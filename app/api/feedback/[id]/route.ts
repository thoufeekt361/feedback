
import { NextRequest, NextResponse } from "next/server";
import { getFeedback, saveFeedback } from "@/lib/feedback";
import { validateFeedback } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = {
  params: Promise<{ id: string }>;
};

// UPDATE FEEDBACK
export async function PUT(
  request: NextRequest,
  context: Context
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const validation = validateFeedback(body);

    if (!validation.valid || !validation.value) {
      return NextResponse.json(
        { success: false, errors: validation.errors },
        { status: 400 }
      );
    }

    const feedback = await getFeedback();

    const index = feedback.findIndex(
      (item) => item.id === id
    );

    if (index === -1) {
      return NextResponse.json(
        {
          success: false,
          message: `Feedback with ID ${id} was not found.`
        },
        { status: 404 }
      );
    }

    feedback[index] = {
      ...feedback[index],
      ...validation.value
    };

    await saveFeedback(feedback);

    return NextResponse.json({
      success: true,
      message: "Feedback updated successfully!",
      feedback: feedback[index]
    });

  } catch (error) {
    console.error("PUT Error:", error);

    return NextResponse.json(
      { success: false, message: "Update failed." },
      { status: 500 }
    );
  }
}

// DELETE FEEDBACK
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const feedback = await getFeedback();

    console.log("DELETE REQUEST ID:", id);
    console.log(
      "AVAILABLE IDS:",
      feedback.map((item) => item.id)
    );

    const updatedFeedback = feedback.filter(
      (item) => item.id !== id
    );

    if (updatedFeedback.length === feedback.length) {
      return NextResponse.json(
        { success: false, message: "Feedback not found" },
        { status: 404 }
      );
    }

    await saveFeedback(updatedFeedback);

    return NextResponse.json({
      success: true,
      message: "Feedback deleted successfully",
    });
  } catch (error) {
    console.error("DELETE ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete feedback" },
      { status: 500 }
    );
  }
}