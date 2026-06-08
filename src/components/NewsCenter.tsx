import React, { useState } from "react";
import type { NewsItem } from "../api";
import { Search, Rss, Clock } from "lucide-react";

interface NewsCenterProps {
  news: NewsItem[];
  onSelectNews: (news: NewsItem) => void;
}

export const NewsCenter: React.FC<NewsCenterProps> = ({ news, onSelectNews }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "prematch" | "tactical" | "interviews">("all");

  const filterNews = (item: NewsItem) => {
    const title = item.title.toLowerCase();
    const desc = item.description.toLowerCase();
    
    // Search query check
    if (searchQuery && !title.includes(searchQuery.toLowerCase()) && !desc.includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Category tabs filter
    if (activeTab === "prematch") {
      return title.includes("nhận định") || title.includes("dự đoán") || title.includes("soi kèo") || desc.includes("nhận định");
    }
    if (activeTab === "tactical") {
      return title.includes("đội hình") || title.includes("chiến thuật") || title.includes("sơ đồ") || title.includes("hlv") || desc.includes("đội hình");
    }
    if (activeTab === "interviews") {
      return title.includes("phỏng vấn") || title.includes("phát biểu") || title.includes("nói gì") || title.includes("chia sẻ");
    }

    return true;
  };

  const filteredNews = news.filter(filterNews);

  return (
    <div className="news-center-container">
      <div className="section-header">
        <h2 className="gradient-text">Tin tức World Cup & Thể thao</h2>
        <div style={{ display: "flex", gap: "6px", alignItems: "center", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          <Rss size={16} color="var(--primary)" />
          <span>Nguồn: VnExpress RSS</span>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="glass-panel filters-bar" style={{ padding: "16px", marginBottom: "24px" }}>
        <div className="search-input-wrapper">
          <Search size={18} />
          <input
            className="search-input"
            type="text"
            placeholder="Tìm kiếm tin tức..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <button
            onClick={() => setActiveTab("all")}
            style={{
              background: activeTab === "all" ? "var(--primary)" : "rgba(255,255,255,0.03)",
              color: activeTab === "all" ? "#000" : "var(--text-secondary)",
              border: "none",
              padding: "8px 16px",
              borderRadius: "8px",
              fontSize: "0.85rem",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            Tất cả
          </button>
          <button
            onClick={() => setActiveTab("prematch")}
            style={{
              background: activeTab === "prematch" ? "var(--primary)" : "rgba(255,255,255,0.03)",
              color: activeTab === "prematch" ? "#000" : "var(--text-secondary)",
              border: "none",
              padding: "8px 16px",
              borderRadius: "8px",
              fontSize: "0.85rem",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            Nhận định
          </button>
          <button
            onClick={() => setActiveTab("tactical")}
            style={{
              background: activeTab === "tactical" ? "var(--primary)" : "rgba(255,255,255,0.03)",
              color: activeTab === "tactical" ? "#000" : "var(--text-secondary)",
              border: "none",
              padding: "8px 16px",
              borderRadius: "8px",
              fontSize: "0.85rem",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            Đội hình & Chiến thuật
          </button>
          <button
            onClick={() => setActiveTab("interviews")}
            style={{
              background: activeTab === "interviews" ? "var(--primary)" : "rgba(255,255,255,0.03)",
              color: activeTab === "interviews" ? "#000" : "var(--text-secondary)",
              border: "none",
              padding: "8px 16px",
              borderRadius: "8px",
              fontSize: "0.85rem",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            Phỏng vấn
          </button>
        </div>
      </div>

      {/* News Grid */}
      {filteredNews.length > 0 ? (
        <div className="news-grid">
          {filteredNews.map((item, idx) => {
            // Clean description (remove img tags from desc text)
            const cleanDesc = item.description.replace(/<img[^>]*>/g, "").replace(/<a[^>]*>.*<\/a>/g, "").trim();

            return (
              <div
                key={idx}
                className="glass-panel glass-panel-hover news-card"
                onClick={() => onSelectNews(item)}
              >
                {item.thumbnail && (
                  <div className="news-card-img-wrapper">
                    <img className="news-card-img" src={item.thumbnail} alt={item.title} />
                  </div>
                )}
                <div className="news-card-body">
                  <div>
                    <h3 className="news-card-title">{item.title}</h3>
                    <p className="news-card-desc" style={{ marginTop: "8px" }}>{cleanDesc}</p>
                  </div>
                  <div className="news-card-footer">
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <Clock size={12} />
                      <span>{item.pubDate}</span>
                    </div>
                    <span style={{ color: "var(--primary)", fontWeight: "bold" }}>Chi tiết →</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ padding: "48px", textAlign: "center", color: "var(--text-muted)" }} className="glass-panel">
          Không tìm thấy bài viết nào.
        </div>
      )}
    </div>
  );
};
