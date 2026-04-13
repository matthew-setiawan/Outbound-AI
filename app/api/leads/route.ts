import { NextRequest, NextResponse } from "next/server";
import { db, getLead } from "@/lib/db";
import { ApiResponse } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const campaignId = searchParams.get("campaignId");
    const status = searchParams.get("status");

    let results = db.leads;

    if (id) {
      const lead = getLead(id);
      if (!lead) {
        return NextResponse.json<ApiResponse<null>>(
          { success: false, error: "Lead not found" },
          { status: 404 }
        );
      }
      return NextResponse.json<ApiResponse<typeof lead>>({
        success: true,
        data: lead,
      });
    }

    if (campaignId) {
      results = results.filter((l) => l.campaignId === campaignId);
    }

    if (status) {
      results = results.filter((l) => l.status === status);
    }

    return NextResponse.json<ApiResponse<typeof results>>({
      success: true,
      data: results,
    });
  } catch (error) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
