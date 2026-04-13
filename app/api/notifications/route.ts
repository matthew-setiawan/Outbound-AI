import { NextRequest, NextResponse } from "next/server";
import { db, getNotifications, updateNotificationRead } from "@/lib/db";
import { ApiResponse } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const unread = searchParams.get("unread");
    const id = searchParams.get("id");

    if (id) {
      const notif = db.notifications.find((n) => n.id === id);
      if (!notif) {
        return NextResponse.json<ApiResponse<null>>(
          { success: false, error: "Notification not found" },
          { status: 404 }
        );
      }
      return NextResponse.json<ApiResponse<typeof notif>>({
        success: true,
        data: notif,
      });
    }

    let results = db.notifications;

    if (unread === "true") {
      results = getNotifications(false); // unread means read === false
    } else if (unread === "false") {
      results = getNotifications(true); // read means read === true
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

    if (!id) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Notification ID required" },
        { status: 400 }
      );
    }

    updateNotificationRead(id);

    const updated = db.notifications.find((n) => n.id === id);
    return NextResponse.json<ApiResponse<typeof updated>>({
      success: true,
      data: updated,
      message: "Notification marked as read",
    });
  } catch (error) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
