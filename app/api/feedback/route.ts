
import { NextRequest, NextResponse } from "next/server";
import { getFeedback, saveFeedback } from "@/lib/feedback";
import { validateFeedback } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const feedback = await getFeedback();

    return NextResponse.json({
      success: true,
      feedback
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to fetch feedback." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = validateFeedback(body);

    if (!result.valid || !result.value) {
      return NextResponse.json(
        {
          success: false,
          errors: result.errors
        },
        { status: 400 }
      );
    }

    const feedback = await getFeedback();

    const newFeedback = {
      id: crypto.randomUUID(),
      ...result.value,
      createdAt: new Date().toISOString()
    };

    feedback.unshift(newFeedback);

    await saveFeedback(feedback);

    return NextResponse.json(
      {
        success: true,
        message: "Feedback submitted successfully!",
        feedback: newFeedback
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong." },
      { status: 500 }
    );
  }
}
