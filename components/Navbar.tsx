
import { MessageSquareText, Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="/" className="brand">
          <div className="brand-icon">
            <MessageSquareText size={23} />
          </div>
          <span>Feedback<span className="brand-highlight">Hub</span></span>
        </a>

        <div className="nav-right">
          <span className="nav-status">
            <span className="status-dot" />
            Feedback Portal
          </span>
          <a href="#feedback-form" className="nav-button">
            <Sparkles size={16} />
            Share feedback
          </a>
        </div>
      </div>
    </nav>
  );
}
