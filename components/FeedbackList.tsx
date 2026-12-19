
"use client";

import { useState } from "react";
import {
  Star,
  Pencil,
  Trash2,
  X,
  Check,
  MessageCircle,
  Clock
} from "lucide-react";

export interface Feedback {
  id: string;
  name: string;
  message: string;
  rating: number;
  category: string;
  createdAt: string;
}

interface Props {
  feedback: Feedback[];
  onRefresh: () => void;
}

const categories = [
  "General",
  "Suggestion",
  "Bug Report",
  "Feature Request"
];

export default function FeedbackList({
  feedback,
  onRefresh
}: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editMessage, setEditMessage] = useState("");
  const [editRating, setEditRating] = useState(5);
  const [editCategory, setEditCategory] = useState("General");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function startEdit(item: Feedback) {
    setEditingId(item.id);
    setEditName(item.name);
    setEditMessage(item.message);
    setEditRating(item.rating);
    setEditCategory(item.category);
    setError("");
  }

  async function updateFeedback(id: string) {
    setError("");

    if (!editName.trim() || editMessage.trim().length < 5) {
      setError("Enter a valid name and message (minimum 5 characters).");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`/api/feedback/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: editName,
          message: editMessage,
          rating: editRating,
          category: editCategory
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.errors?.join(" ") || data.message);
        return;
      }

      setEditingId(null);
      onRefresh();
    } catch {
      setError("Unable to update feedback.");
    } finally {
      setLoading(false);
    }
  }

  async function deleteFeedback(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this feedback?"
    );

    if (!confirmed) return;

    setLoading(true);

    try {
      const response = await fetch(`/api/feedback/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        window.alert(data.message || "Delete failed.");
        return;
      }

      onRefresh();
    } catch {
      window.alert("Unable to delete feedback.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="list-section" id="feedback-list">
      <div className="list-heading">
        <div>
          <span className="eyebrow">COMMUNITY VOICES</span>
          <h2>Recent feedback</h2>
          <p>What people are saying about their experience.</p>
        </div>

        <div className="feedback-count">
          <MessageCircle size={17} />
          {feedback.length} {feedback.length === 1 ? "Review" : "Reviews"}
        </div>
      </div>

      {feedback.length === 0 ? (
        <div className="empty-state">
          <MessageCircle size={38} />
          <h3>No feedback yet</h3>
          <p>Be the first to share your experience!</p>
        </div>
      ) : (
        <div className="feedback-grid">
          {feedback.map((item) => (
            <article className="feedback-card" key={item.id}>
              {editingId === item.id ? (
                <div className="edit-form">
                  <h3>Edit feedback</h3>

                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Name"
                    maxLength={50}
                  />

                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                  >
                    {categories.map((cat) => (
                      <option key={cat}>{cat}</option>
                    ))}
                  </select>

                  <textarea
                    value={editMessage}
                    onChange={(e) => setEditMessage(e.target.value)}
                    maxLength={1000}
                    rows={4}
                  />

                  <div className="edit-rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setEditRating(star)}
                      >
                        <Star
                          size={22}
                          fill={star <= editRating ? "#f5a623" : "transparent"}
                          color={star <= editRating ? "#f5a623" : "#cbd5e1"}
                        />
                      </button>
                    ))}
                  </div>

                  {error && <p className="error-message">{error}</p>}

                  <div className="edit-actions">
                    <button
                      className="save-button"
                      disabled={loading}
                      onClick={() => updateFeedback(item.id)}
                    >
                      <Check size={16} /> Save
                    </button>

                    <button
                      className="cancel-button"
                      onClick={() => setEditingId(null)}
                    >
                      <X size={16} /> Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="card-top">
                    <div className="user-info">
                      <div className="avatar">
                        {item.name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <h3>{item.name}</h3>
                        <span className="date">
                          <Clock size={12} />
                          {new Date(item.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric"
                            }
                          )}
                        </span>
                      </div>
                    </div>

                    <span className="category-badge">
                      {item.category}
                    </span>
                  </div>

                  <div className="card-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={16}
                        fill={star <= item.rating ? "#f5a623" : "transparent"}
                        color={star <= item.rating ? "#f5a623" : "#cbd5e1"}
                      />
                    ))}
                  </div>

                  <p className="feedback-message">{item.message}</p>

                  <div className="card-actions">
                    <button
                      className="edit-action"
                      onClick={() => startEdit(item)}
                      disabled={loading}
                    >
                      <Pencil size={15} /> Edit
                    </button>

                    <button
                      className="delete-action"
                      onClick={() => deleteFeedback(item.id)}
                      disabled={loading}
                    >
                      <Trash2 size={15} /> Delete
                    </button>
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
