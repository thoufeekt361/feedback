
export interface FeedbackInput {
  name: string;
  message: string;
  rating: number;
  category: string;
}

export function validateFeedback(data: unknown): {
  valid: boolean;
  errors: string[];
  value?: FeedbackInput;
} {
  const errors: string[] = [];

  if (!data || typeof data !== "object") {
    return {
      valid: false,
      errors: ["Invalid feedback data."]
    };
  }

  const input = data as Record<string, unknown>;

  if (typeof input.name !== "string" || !input.name.trim()) {
    errors.push("Name is required.");
  } else if (input.name.trim().length > 50) {
    errors.push("Name must be under 50 characters.");
  }

  if (
    typeof input.message !== "string" ||
    !input.message.trim()
  ) {
    errors.push("Feedback message is required.");
  } else if (input.message.trim().length < 5) {
    errors.push("Message must contain at least 5 characters.");
  } else if (input.message.trim().length > 1000) {
    errors.push("Message cannot exceed 1000 characters.");
  }

  if (
    typeof input.rating !== "number" ||
    !Number.isInteger(input.rating) ||
    input.rating < 1 ||
    input.rating > 5
  ) {
    errors.push("Rating must be between 1 and 5.");
  }

  const categories = [
    "General",
    "Suggestion",
    "Bug Report",
    "Feature Request"
  ];

  if (
    typeof input.category !== "string" ||
    !categories.includes(input.category)
  ) {
    errors.push("Please select a valid category.");
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: [],
    value: {
      name: (input.name as string).trim(),
      message: (input.message as string).trim(),
      rating: input.rating as number,
      category: input.category as string
    }
  };
}
