import { NextRequest, NextResponse } from "next/server";
import { db, getCampaign, updateCampaignStatus } from "@/lib/db";
import { ApiResponse } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const status = searchParams.get("status");

    let results = db.campaigns;

    if (id) {
      const campaign = getCampaign(id);
      if (!campaign) {
        return NextResponse.json<ApiResponse<null>>(
          { success: false, error: "Campaign not found" },
          { status: 404 }
        );
      }
      return NextResponse.json<ApiResponse<typeof campaign>>({
        success: true,
        data: campaign,
      });
    }

    if (status) {
      results = results.filter((c) => c.status === status);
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

export async function PUT(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const body = await req.json();

    if (!id) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Campaign ID required" },
        { status: 400 }
      );
    }

    const campaign = getCampaign(id);
    if (!campaign) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Campaign not found" },
        { status: 404 }
      );
    }

    if (body.status) {
      updateCampaignStatus(id, body.status);
    }

    const updated = getCampaign(id);
    return NextResponse.json<ApiResponse<typeof updated>>({
      success: true,
      data: updated,
    });
  } catch (error) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
