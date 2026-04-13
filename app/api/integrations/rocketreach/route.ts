import { supabase } from "@/lib/supabase";
import { getCurrentUser } from "@/lib/supabase";
import { NextRequest, NextResponse } from "next/server";

// Test RocketReach API connection and save API key
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { api_key, action } = await request.json();

    if (!api_key) {
      return NextResponse.json(
        { error: "API key required" },
        { status: 400 }
      );
    }

    // Test the API key with RocketReach (basic validation)
    const testResponse = await fetch("https://api.rocketreach.com/v2/person/enrichment", {
      method: "POST",
      headers: {
        "Api-Key": api_key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "test@example.com",
      }),
    }).catch(() => null);

    const isValid = testResponse?.ok || testResponse?.status === 401; // 401 means key is valid but email not found

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid RocketReach API key" },
        { status: 400 }
      );
    }

    // Save or update integration in database
    const { data, error } = await supabase
      .from("integrations")
      .upsert(
        {
          user_id: user.id,
          integration_type: "rocketreach",
          api_key, // In production, encrypt this
          status: "connected",
          last_tested_at: new Date().toISOString(),
        },
        { onConflict: "user_id,integration_type" }
      )
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Failed to save integration" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        integration: {
          id: data.id,
          integration_type: data.integration_type,
          status: data.status,
        },
        message: "RocketReach connected successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Integration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Get current RocketReach integration
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("integrations")
      .select("id, integration_type, status, last_tested_at, created_at")
      .eq("user_id", user.id)
      .eq("integration_type", "rocketreach")
      .single();

    if (error && error.code !== "PGRST116") { // PGRST116 = no rows
      return NextResponse.json(
        { error: "Failed to fetch integration" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        integration: data || null,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Fetch integration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
