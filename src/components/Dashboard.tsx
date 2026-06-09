import React, { useState } from "react";
import type { Match, Team, Group, NewsItem, Stadium } from "../api";
import { formatToUserLocalTime } from "../api";
import { Play, Calendar, Trophy, ArrowRight, Newspaper } from "lucide-react";

interface DashboardProps {
  matches: Match[];
  teams: Team[];
  groups: Group[];
  news: NewsItem[];
  onSelectMatch: (match: Match) => void;
  onSelectNews: (news: NewsItem) => void;
  onStartSimulation: (matchId: string) => void;
  teamMap: Record<string, Team>;
  stadiumMap: Record<string, Stadium>;
  onViewAllMatches?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  matches,
  groups,
  news,
  onSelectMatch,
  onSelectNews,
  onStartSimulation,
  teamMap,
  stadiumMap,
  onViewAllMatches
}) => {
  const [selectedGroupIndex, setSelectedGroupIndex] = useState(0);

  // Find any live match, or the first upcoming match
  const liveMatch = matches.find((m) => m.time_elapsed === "live") || matches[0];

  const getTeamInfo = (teamId: string, label?: string) => {
    const team = teamMap[teamId];
    if (team) return { name: team.name_en, flag: team.flag };
    return { name: label || "Chưa xác định", flag: "https://flagcdn.com/w80/un.png" };
  };

  const currentGroup = groups[selectedGroupIndex];

  return (
    <div className="dashboard-container">
      {/* Hero Banner */}
      {liveMatch && (
        <div className="glass-panel hero-banner">
          <div className="hero-layout">
            <div className="hero-live-card">
              <div className="hero-title-area">
                <div>
                  <span className="pulse-badge" style={{ marginBottom: "8px" }}>
                    <span className="pulse-dot"></span>
                    {liveMatch.time_elapsed === "live" ? "TRẬN ĐẤU TRỰC TIẾP" : "TRẬN TIÊU BIỂU"}
                  </span>
                  <h2 className="gradient-text" style={{ fontSize: "1.8rem", marginTop: "4px" }}>
                    World Cup 2026 Match Center
                  </h2>
                </div>
                {liveMatch.time_elapsed !== "live" && liveMatch.time_elapsed !== "finished" && (
                  <button
                    className="sim-btn"
                    onClick={() => onStartSimulation(liveMatch.id)}
                  >
                    <Play size={14} fill="#fff" /> Giả lập Realtime
                  </button>
                )}
              </div>

              <div className="hero-match-box" onClick={() => onSelectMatch(liveMatch)} style={{ cursor: "pointer" }}>
                <div className="hero-team">
                  <img
                    className="team-flag-large"
                    src={getTeamInfo(liveMatch.home_team_id, liveMatch.home_team_label).flag}
                    alt="Home flag"
                  />
                  <div className="team-name-large">
                    {getTeamInfo(liveMatch.home_team_id, liveMatch.home_team_label).name}
                  </div>
                </div>

                <div className="hero-score-area">
                  <div className="hero-score">
                    {liveMatch.home_score} - {liveMatch.away_score}
                  </div>
                  <div className="hero-time">
                    {liveMatch.time_elapsed === "live"
                      ? "Đang đá"
                      : liveMatch.time_elapsed === "finished"
                      ? "Kết thúc"
                      : "Chưa bắt đầu"}
                  </div>
                </div>

                <div className="hero-team">
                  <img
                    className="team-flag-large"
                    src={getTeamInfo(liveMatch.away_team_id, liveMatch.away_team_label).flag}
                    alt="Away flag"
                  />
                  <div className="team-name-large">
                    {getTeamInfo(liveMatch.away_team_id, liveMatch.away_team_label).name}
                  </div>
                </div>
              </div>

              <div className="hero-events-ticker">
                <div className="event-ticker-item">
                  <Calendar size={14} color="var(--primary)" />
                  <span>Sân vận động: {stadiumMap[liveMatch.stadium_id]?.name_en || liveMatch.stadium_id} | Thời gian: {formatToUserLocalTime(liveMatch.local_date, liveMatch.stadium_id)}</span>
                </div>
              </div>
            </div>

            {/* Quick News in Hero */}
            <div className="hero-news-quick">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3 style={{ fontSize: "1.1rem" }}>Tin nổi bật</h3>
                <Newspaper size={16} color="var(--primary)" />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {news.slice(0, 3).map((item, idx) => (
                  <div
                    key={idx}
                    className="quick-news-card"
                    onClick={() => onSelectNews(item)}
                  >
                    <img className="quick-news-thumb" src={item.thumbnail} alt="News thumbnail" />
                    <div className="quick-news-info">
                      <h4 className="quick-news-title">{item.title}</h4>
                      <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{item.pubDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Columns */}
      <div className="dashboard-grid">
        {/* Matches Overview */}
        <div>
          <div className="section-header">
            <h3>Trận đấu sắp diễn ra</h3>
            <button
              style={{ background: "transparent", border: "none", color: "var(--primary)", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
              onClick={onViewAllMatches}
            >
              Xem tất cả <ArrowRight size={14} />
            </button>
          </div>

          <div className="match-list-grid">
            {matches.slice(0, 5).map((match) => (
              <div
                key={match.id}
                className="glass-panel glass-panel-hover match-card"
                onClick={() => onSelectMatch(match)}
              >
                <div className="match-team home">
                  <span className="team-name-small">{getTeamInfo(match.home_team_id, match.home_team_label).name}</span>
                  <img
                    className="team-flag-small"
                    src={getTeamInfo(match.home_team_id, match.home_team_label).flag}
                    alt="Home Flag"
                  />
                </div>

                <div className="match-middle">
                  <div className="match-score-box">
                    <span className={`match-score-num ${match.time_elapsed === "live" ? "live" : ""}`}>
                      {match.home_score}
                    </span>
                    <span className="match-score-colon">-</span>
                    <span className={`match-score-num ${match.time_elapsed === "live" ? "live" : ""}`}>
                      {match.away_score}
                    </span>
                  </div>
                  <span className={`match-status-label ${match.time_elapsed.toLowerCase()}`}>
                    {match.time_elapsed === "live"
                      ? "Live"
                      : match.time_elapsed === "finished"
                      ? "Kết thúc"
                      : "Chưa đá"}
                  </span>
                </div>

                <div className="match-team away">
                  <img
                    className="team-flag-small"
                    src={getTeamInfo(match.away_team_id, match.away_team_label).flag}
                    alt="Away Flag"
                  />
                  <span className="team-name-small">{getTeamInfo(match.away_team_id, match.away_team_label).name}</span>
                </div>

                <div className="match-card-meta">
                  <span>Matchday {match.matchday} | Bảng {match.group}</span>
                  <span>{formatToUserLocalTime(match.local_date, match.stadium_id)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Group Standings */}
        <div>
          <div className="section-header">
            <h3>Bảng xếp hạng</h3>
            <Trophy size={18} color="var(--accent)" />
          </div>

          <div className="glass-panel group-standings-card">
            <div style={{ display: "flex", gap: "6px", overflowX: "auto", paddingBottom: "12px", marginBottom: "16px" }}>
              {groups.map((group, idx) => (
                <button
                  key={group._id}
                  onClick={() => setSelectedGroupIndex(idx)}
                  style={{
                    background: selectedGroupIndex === idx ? "var(--primary)" : "rgba(255,255,255,0.03)",
                    border: "none",
                    color: selectedGroupIndex === idx ? "#000" : "var(--text-secondary)",
                    padding: "6px 12px",
                    borderRadius: "6px",
                    fontWeight: "bold",
                    fontSize: "0.8rem",
                    cursor: "pointer",
                    transition: "all 0.2s"
                  }}
                >
                  Bảng {group.name}
                </button>
              ))}
            </div>

            {currentGroup ? (
              <div className="standings-group-section">
                <h4 className="standings-group-name">Bảng {currentGroup.name}</h4>
                <table className="standings-table">
                  <thead>
                    <tr>
                      <th className="team-col">Đội tuyển</th>
                      <th>Trận</th>
                      <th>T-H-B</th>
                      <th>Hiệu số</th>
                      <th>Điểm</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentGroup.teams
                      .map((gt) => {
                        const team = teamMap[gt.team_id];
                        return { ...gt, name: team?.name_en || `Đội ${gt.team_id}`, flag: team?.flag };
                      })
                      .sort((a, b) => {
                        const ptsA = parseInt(a.pts);
                        const ptsB = parseInt(b.pts);
                        if (ptsA !== ptsB) return ptsB - ptsA;
                        const gdA = parseInt(a.gd);
                        const gdB = parseInt(b.gd);
                        return gdB - gdA;
                      })
                      .map((team, idx) => (
                        <tr key={idx}>
                          <td className="team-col">
                            <div className="standings-team-cell">
                              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", width: "12px" }}>
                                {idx + 1}
                              </span>
                              {team.flag && (
                                <img className="standings-flag" src={team.flag} alt="Flag" />
                              )}
                              <span style={{ fontWeight: idx < 2 ? "600" : "normal" }}>{team.name}</span>
                            </div>
                          </td>
                          <td>{team.mp}</td>
                          <td>{team.w}-{team.d}-{team.l}</td>
                          <td>{parseInt(team.gd) > 0 ? `+${team.gd}` : team.gd}</td>
                          <td className="standings-pts">{team.pts}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ color: "var(--text-muted)", textAlign: "center", padding: "24px" }}>
                Đang tải bảng xếp hạng...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
