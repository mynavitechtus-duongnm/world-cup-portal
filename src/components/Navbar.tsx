import React from "react";
import { Trophy, Activity } from "lucide-react";

interface NavbarProps {
  currentTab: "dashboard" | "matches" | "news";
  setCurrentTab: (tab: "dashboard" | "matches" | "news") => void;
  liveMatchesCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  liveMatchesCount
}) => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="/" className="brand" onClick={(e) => { e.preventDefault(); setCurrentTab("dashboard"); }}>
          <div className="brand-logo">
            <Trophy size={20} color="#fff" />
          </div>
          <div className="brand-text">
            WC2026<span style={{ color: "var(--primary)" }}>PORTAL</span>
          </div>
        </a>

        <ul className="nav-links">
          <li>
            <button
              className={`nav-link-btn ${currentTab === "dashboard" ? "active" : ""}`}
              onClick={() => setCurrentTab("dashboard")}
            >
              Trang chủ
            </button>
          </li>
          <li>
            <button
              className={`nav-link-btn ${currentTab === "matches" ? "active" : ""}`}
              onClick={() => setCurrentTab("matches")}
              style={{ display: "flex", alignItems: "center", gap: "6px" }}
            >
              Lịch thi đấu
              {liveMatchesCount > 0 && (
                <span className="pulse-badge" style={{ padding: "2px 6px", fontSize: "0.6rem", gap: "3px" }}>
                  <span className="pulse-dot"></span>
                  {liveMatchesCount} Live
                </span>
              )}
            </button>
          </li>
          <li>
            <button
              className={`nav-link-btn ${currentTab === "news" ? "active" : ""}`}
              onClick={() => setCurrentTab("news")}
            >
              Tin tức
            </button>
          </li>
        </ul>

        <div className="sim-speed-indicator">
          <Activity size={14} color="var(--primary)" />
          <span>Realtime Engine Active</span>
        </div>
      </div>
    </nav>
  );
};
