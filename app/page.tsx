
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Star,
  MessageSquareText,
  Users,
  TrendingUp,
  RefreshCw,
  ArrowRight
} from "lucide-react";

import Navbar from "@/components/Navbar";
import FeedbackForm from "@/components/FeedbackForm";
import FeedbackList, {
  Feedback
} from "@/components/FeedbackList";

export default function Home() {
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [notification, setNotification] = useState("");

  const fetchFeedback = useCallback(async () => {
    try {
      const response = await fetch("/api/feedback", {
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error("Failed to fetch feedback");
      }

      const data = await response.json();
      setFeedback(data.feedback);
    } catch {
      showNotification("Unable to load feedback.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  function showNotification(message: string) {
    setNotification(message);

    window.setTimeout(() => {
      setNotification("");
    }, 3000);
  }

  function handleSuccess() {
    fetchFeedback();
    showNotification("Feedback submitted successfully!");
  }

  const averageRating =
    feedback.length > 0
      ? (
          feedback.reduce((sum, item) => sum + item.rating, 0) /
          feedback.length
        ).toFixed(1)
      : "0.0";

  const categories = [
    "All",
    "General",
    "Suggestion",
    "Bug Report",
    "Feature Request"
  ];

  const filteredFeedback =
    filter === "All"
      ? feedback
      : feedback.filter((item) => item.category === filter);

  return (
    <main>
      <Navbar />

      {notification && (
        <div className="notification">
          <span className="notification-dot" />
          {notification}
        </div>
      )}

      <div className="main-container">
        <section className="hero">
          <div className="hero-content">
            <span className="hero-label">
              <span className="hero-dot" />
              COMMUNITY FEEDBACK PLATFORM
            </span>

            <h1>
              Every voice
              <br />
              makes us <span>better.</span>
            </h1>

            <p>
              Your thoughts matter. Share your ideas, rate your
              experience and help us build something amazing together.
            </p>

            <a href="#feedback-form" className="hero-button">
              Share your thoughts
              <ArrowRight size={18} />
            </a>

            <div className="hero-note">
              <Users size={16} />
              Built for community voices
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-circle circle-one" />
            <div className="visual-circle circle-two" />

            <div className="visual-card">
              <div className="visual-icon">
                <MessageSquareText size={29} />
              </div>

              <h3>Your feedback matters!</h3>
              <p>Good ideas start with conversations.</p>

              <div className="visual-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={21}
                    fill="#f5a623"
                    color="#f5a623"
                  />
                ))}
              </div>

              <div className="visual-bottom">
                <span className="mini-avatar">F</span>
                <span className="mini-avatar avatar-two">H</span>
                <span className="mini-avatar avatar-three">U</span>
                <span className="visual-community">
                  Community feedback
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">
              <MessageSquareText size={22} />
            </div>
            <div>
              <span className="stat-label">Total feedback</span>
              <h3>{feedback.length}</h3>
              <span className="stat-description">
                Community responses
              </span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon yellow">
              <Star size={22} />
            </div>
            <div>
              <span className="stat-label">Average rating</span>
              <h3>{averageRating}<span className="out-of"> / 5</span></h3>
              <span className="stat-description">
                Overall satisfaction
              </span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <TrendingUp size={22} />
            </div>
            <div>
              <span className="stat-label">Positive ratings</span>
              <h3>
                {feedback.length
                  ? Math.round(
                      (feedback.filter((item) => item.rating >= 4).length /
                        feedback.length) *
                        100
                    )
                  : 0}
                %
              </h3>
              <span className="stat-description">
                Ratings of 4 or 5 stars
              </span>
            </div>
          </div>
        </section>

        <div className="content-grid">
          <FeedbackForm onSuccess={handleSuccess} />

          <aside className="info-card">
            <div className="info-icon">
              <Star size={25} />
            </div>

            <span className="eyebrow">WHY FEEDBACK?</span>
            <h2>Make your voice count.</h2>

            <p>
              Every suggestion, idea and experience helps create
              something better for everyone.
            </p>

            <div className="info-points">
              <div>
                <span>01</span>
                <p>Share honest opinions</p>
              </div>
              <div>
                <span>02</span>
                <p>Suggest improvements</p>
              </div>
              <div>
                <span>03</span>
                <p>Make a real difference</p>
              </div>
            </div>

            <div className="info-footer">
              Your feedback creates impact.
            </div>
          </aside>
        </div>

        <section className="community-section">
          <div className="filter-heading">
            <div>
              <span className="eyebrow">WHAT PEOPLE THINK</span>
              <h2>Community feedback</h2>
              <p>Explore the latest experiences and suggestions.</p>
            </div>

            <button
              className="refresh-button"
              onClick={() => {
                setLoading(true);
                fetchFeedback();
              }}
              disabled={loading}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          <div className="filter-tabs">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  filter === category
                    ? "filter-tab active"
                    : "filter-tab"
                }
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loading-state">
              <RefreshCw className="spin" size={25} />
              <p>Loading feedback...</p>
            </div>
          ) : (
            <FeedbackList
              feedback={filteredFeedback}
              onRefresh={fetchFeedback}
            />
          )}
        </section>

        <footer className="footer">
          <div className="footer-brand">
            <MessageSquareText size={20} />
            FeedbackHub
          </div>

          <p>Made with care. Powered by Next.js.</p>

          <span>© 2026 FeedbackHub. All rights reserved.</span>
        </footer>
      </div>
    </main>
  );
}
