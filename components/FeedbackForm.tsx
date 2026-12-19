
"use client";

import { useState, FormEvent } from "react";
import {
  Send,
  Star,
  User,
  MessageSquare,
  Tag,
  Loader2
} from "lucide-react";

interface FeedbackFormProps {
  onSuccess: () => void;
}

export default function FeedbackForm({
  onSuccess
}: FeedbackFormProps) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [category, setCategory] = useState("General");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [hoverRating, setHoverRating] = useState(0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors([]);

    if (!name.trim() || !message.trim()) {
      setErrors(["Please fill in all required fields."]);
      return;
    }

    if (message.trim().length < 5) {
      setErrors(["Message must contain at least 5 characters."]);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          message,
          rating,
          category
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(data.errors || [data.message]);
        return;
      }

      setName("");
      setMessage("");
      setRating(5);
      setCategory("General");

      onSuccess();
    } catch {
      setErrors(["Network error. Please try again."]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="form-card" id="feedback-form">
      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR VOICE MATTERS</span>
          <h2>Share your feedback</h2>
          <p>Help us make things better with your thoughts.</p>
        </div>

        <div className="heading-icon">
          <MessageSquare size={23} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="feedback-form">
        <div className="form-group">
          <label htmlFor="name">
            <User size={16} /> Your name
          </label>

          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            value={name}
            maxLength={50}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">
            <Tag size={16} /> Feedback category
          </label>

          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>General</option>
            <option>Suggestion</option>
            <option>Bug Report</option>
            <option>Feature Request</option>
          </select>
        </div>

        <div className="form-group">
          <label>
            <Star size={16} /> Your rating
          </label>

          <div className="rating-input">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className="star-button"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} stars`}
              >
                <Star
                  size={27}
                  fill={
                    star <= (hoverRating || rating)
                      ? "#f5a623"
                      : "transparent"
                  }
                  color={
                    star <= (hoverRating || rating)
                      ? "#f5a623"
                      : "#cbd5e1"
                  }
                />
              </button>
            ))}

            <span className="rating-label">
              {rating}/5
            </span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="message">
            <MessageSquare size={16} /> Your message
          </label>

          <textarea
            id="message"
            placeholder="Tell us what you think..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            minLength={5}
            maxLength={1000}
            rows={5}
            required
          />

          <span className="character-count">
            {message.length}/1000 characters
          </span>
        </div>

        {errors.length > 0 && (
          <div className="error-message" role="alert">
            {errors.map((error, index) => (
              <p key={index}>{error}</p>
            ))}
          </div>
        )}

        <button
          type="submit"
          className="submit-button"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="spin" size={18} />
              Submitting...
            </>
          ) : (
            <>
              Submit feedback <Send size={17} />
            </>
          )}
        </button>
      </form>
    </section>
  );
}
