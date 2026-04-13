import { NextRequest, NextResponse } from "next/server";
import { db, getConversation } from "@/lib/db";
import { ApiResponse } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const leadId = searchParams.get("leadId");
    const campaignId = searchParams.get("campaignId");

    let results = db.conversations;

    if (leadId) {
      const conversation = getConversation(leadId);
      if (!conversation) {
        return NextResponse.json<ApiResponse<null>>(
          { success: false, error: "Conversation not found" },
          { status: 404 }
        );
      }
      return NextResponse.json<ApiResponse<typeof conversation>>({
        success: true,
        data: conversation,
      });
    }

    if (campaignId) {
      results = results.filter((c) => c.campaignId === campaignId);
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
