import React, { useState } from "react";
import type { Match, Team } from "../api";
import { formatToUserLocalTime } from "../api";
import { generateLineups } from "../squadData";
import type { Player as PitchPlayer } from "../squadData";
import { X, Play, Square, Sparkles, Users } from "lucide-react";

interface MatchDetailProps {
  match: Match;
  teamMap: Record<string, Team>;
  stadiumName: string;
  onClose: () => void;
  // Simulation props
  isSimulating: boolean;
  onToggleSim: (matchId: string) => void;
  simTime: number;
  simHomeScore: number;
  simAwayScore: number;
  simStats: {
    homePossession: number;
    awayPossession: number;
    homeShots: number;
    awayShots: number;
    homeFouls: number;
    awayFouls: number;
    homeCorners: number;
    awayCorners: number;
    homeSaves: number;
    awaySaves: number;
  };
  simEvents: {
    minute: number;
    type: "goal" | "card-yellow" | "card-red" | "sub";
    team: "home" | "away";
    description: string;
  }[];
}

export const MatchDetail: React.FC<MatchDetailProps> = ({
  match,
  teamMap,
  stadiumName,
  onClose,
  isSimulating,
  onToggleSim,
  simTime,
  simHomeScore,
  simAwayScore,
  simStats,
  simEvents
}) => {
  const [activeTab, setActiveTab] = useState<"lineups" | "stats" | "timeline">("lineups");
  const [isOfficialLineup, setIsOfficialLineup] = useState(true);
  const [hoveredPlayer, setHoveredPlayer] = useState<PitchPlayer | null>(null);

  const homeTeam = teamMap[match.home_team_id];
  const awayTeam = teamMap[match.away_team_id];

  const homeName = homeTeam?.name_en || match.home_team_label || "Home";
  const awayName = awayTeam?.name_en || match.away_team_label || "Away";

  // Generate lineups based on state
  const lineups = generateLineups(homeName, awayName, isOfficialLineup);

  const getTeamInfo = (teamId: string, label?: string) => {
    const team = teamMap[teamId];
    if (team) return { name: team.name_en, flag: team.flag };
    return { name: label || "Chưa xác định", flag: "https://flagcdn.com/w80/un.png" };
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-panel modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <h3 style={{ fontSize: "1.1rem" }}>Chi tiết trận đấu #{match.id}</h3>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Hero Banner */}
        <div className="detail-hero">
          {/* Sim Controls */}
          <div className="detail-sim-box">
            {match.finished !== "TRUE" && (
              <button
                className={`sim-btn ${isSimulating ? "active" : ""}`}
                onClick={() => onToggleSim(match.id)}
              >
                {isSimulating ? (
                  <>
                    <Square size={14} fill="#fff" /> Dừng giả lập
                  </>
                ) : (
                  <>
                    <Play size={14} fill="#fff" /> Bắt đầu giả lập
                  </>
                )}
              </button>
            )}
          </div>

          <div className="detail-teams-row">
            <div className="detail-team">
              <img
                className="team-flag-large"
                src={getTeamInfo(match.home_team_id, match.home_team_label).flag}
                alt="Home flag"
              />
              <span className="team-name-large">{homeName}</span>
            </div>

            <div className="detail-score-box">
              <div className="detail-score-numbers">
                {isSimulating ? `${simHomeScore} - ${simAwayScore}` : `${match.home_score} - ${match.away_score}`}
              </div>
              <div className="hero-time">
                {match.time_elapsed === "live" ? `Đang đá: ${simTime}'` : match.finished === "TRUE" ? "Kết thúc" : "Chưa bắt đầu"}
              </div>
            </div>

            <div className="detail-team">
              <img
                className="team-flag-large"
                src={getTeamInfo(match.away_team_id, match.away_team_label).flag}
                alt="Away flag"
              />
              <span className="team-name-large">{awayName}</span>
            </div>
          </div>

          <div className="detail-match-info">
            <span>Sân vận động: {stadiumName}</span>
            <span>Vòng đấu: {match.group} | Thời gian: {formatToUserLocalTime(match.local_date, match.stadium_id)}</span>
          </div>
        </div>

        {/* Tab links */}
        <div className="detail-tabs">
          <button
            className={`tab-btn ${activeTab === "lineups" ? "active" : ""}`}
            onClick={() => setActiveTab("lineups")}
          >
            Đội hình ra sân
          </button>
          <button
            className={`tab-btn ${activeTab === "stats" ? "active" : ""}`}
            onClick={() => setActiveTab("stats")}
          >
            Thống kê trận đấu
          </button>
          <button
            className={`tab-btn ${activeTab === "timeline" ? "active" : ""}`}
            onClick={() => setActiveTab("timeline")}
          >
            Diễn biến trận đấu
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-pane-content">
          {activeTab === "lineups" && (
            <div>
              <div className="lineup-toggle-header">
                <div>
                  <h4 style={{ fontSize: "1rem" }}>Đội hình chiến thuật</h4>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Sơ đồ: {lineups.home.formation} vs {lineups.away.formation}
                  </span>
                </div>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    onClick={() => setIsOfficialLineup(true)}
                    style={{
                      background: isOfficialLineup ? "var(--primary)" : "rgba(255,255,255,0.03)",
                      color: isOfficialLineup ? "#000" : "var(--text-secondary)",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      cursor: "pointer"
                    }}
                  >
                    Chính thức
                  </button>
                  <button
                    onClick={() => setIsOfficialLineup(false)}
                    style={{
                      background: !isOfficialLineup ? "var(--primary)" : "rgba(255,255,255,0.03)",
                      color: !isOfficialLineup ? "#000" : "var(--text-secondary)",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      cursor: "pointer"
                    }}
                  >
                    Dự kiến
                  </button>
                </div>
              </div>

              {/* Graphic Tactical Pitch */}
              <div className="pitch-container">
                {/* SVG lines */}
                <svg viewBox="0 0 100 120" className="pitch-lines">
                  <rect x="5" y="5" width="90" height="110" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
                  <line x1="5" y1="60" x2="95" y2="60" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
                  <circle cx="50" cy="60" r="14" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
                  <circle cx="50" cy="60" r="0.8" fill="rgba(255,255,255,0.4)" />
                  {/* Home Penalty Box */}
                  <rect x="25" y="97" width="50" height="18" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
                  <rect x="38" y="107" width="24" height="8" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
                  {/* Away Penalty Box */}
                  <rect x="25" y="5" width="50" height="18" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
                  <rect x="38" y="5" width="24" height="8" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
                  {/* Penalty Spot */}
                  <circle cx="50" cy="103" r="0.8" fill="rgba(255,255,255,0.4)" />
                  <circle cx="50" cy="17" r="0.8" fill="rgba(255,255,255,0.4)" />
                  {/* Arcs */}
                  <path d="M 38 97 A 12 12 0 0 1 62 97" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" transform="rotate(180 50 97)" />
                  <path d="M 38 23 A 12 12 0 0 0 62 23" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
                </svg>

                {/* Home Players */}
                {lineups.home.players.map((player, idx) => (
                  <div
                    key={`home-${idx}`}
                    className={`pitch-player-node home-team ${player.isStar ? "star-player" : ""}`}
                    style={{ left: `${player.x}%`, top: `${player.y}%` }}
                    onMouseEnter={() => setHoveredPlayer(player)}
                    onMouseLeave={() => setHoveredPlayer(null)}
                  >
                    <div className="player-dot">{player.number}</div>
                    <div className="player-name-lbl">{player.name}</div>
                  </div>
                ))}

                {/* Away Players */}
                {lineups.away.players.map((player, idx) => (
                  <div
                    key={`away-${idx}`}
                    className={`pitch-player-node away-team ${player.isStar ? "star-player" : ""}`}
                    style={{ left: `${player.x}%`, top: `${player.y}%` }}
                    onMouseEnter={() => setHoveredPlayer(player)}
                    onMouseLeave={() => setHoveredPlayer(null)}
                  >
                    <div className="player-dot">{player.number}</div>
                    <div className="player-name-lbl">{player.name}</div>
                  </div>
                ))}

                {/* Hover Player Card Tooltip */}
                {hoveredPlayer && (
                  <div className="player-tooltip">
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div className="player-num-cell" style={{ color: "var(--accent)", fontSize: "1.1rem" }}>
                        #{hoveredPlayer.number}
                      </div>
                      <div>
                        <div style={{ fontWeight: "bold", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "4px" }}>
                          {hoveredPlayer.name}
                          {hoveredPlayer.isStar && <Sparkles size={12} color="var(--accent)" />}
                        </div>
                        <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                          Vai trò: {hoveredPlayer.position} {hoveredPlayer.isCaptain ? "(C)" : ""}
                        </div>
                      </div>
                    </div>
                    <div className="tooltip-rating">⭐ {hoveredPlayer.rating}</div>
                  </div>
                )}
              </div>

              {/* Lineup List layout */}
              <div className="lineup-split-layout">
                {/* Home Column */}
                <div className="squad-column">
                  <div className="squad-column-title">
                    <span style={{ fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px" }}>
                      <Users size={16} color="var(--primary)" />
                      {homeName}
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "var(--accent)" }}>{lineups.home.formation}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "4px" }}>ĐỘI HÌNH CHÍNH</div>
                    {lineups.home.players.map((p, idx) => (
                      <div key={idx} className="lineup-list-item">
                        <div className="player-info-cell">
                          <span className="player-num-cell">#{p.number}</span>
                          <span className="player-name-cell" style={{ fontWeight: p.isStar ? "bold" : "normal" }}>
                            {p.name} {p.isCaptain ? "(C)" : ""}
                          </span>
                        </div>
                        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                          <span className={`player-pos-badge ${p.position}`}>{p.position}</span>
                          <span className="player-rating-badge" style={{
                            background: p.rating >= 8.0 ? "rgba(16, 185, 129, 0.15)" : "rgba(255, 255, 255, 0.04)",
                            color: p.rating >= 8.0 ? "var(--primary)" : "var(--text-secondary)"
                          }}>
                            {p.rating}
                          </span>
                        </div>
                      </div>
                    ))}
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", margin: "10px 0 4px 0" }}>CẦU THỦ DỰ BỊ</div>
                    {lineups.home.substitutes.slice(0, 5).map((p, idx) => (
                      <div key={idx} className="lineup-list-item" style={{ opacity: 0.75 }}>
                        <div className="player-info-cell">
                          <span className="player-num-cell">#{p.number}</span>
                          <span>{p.name}</span>
                        </div>
                        <span className={`player-pos-badge ${p.position}`}>{p.position}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Away Column */}
                <div className="squad-column">
                  <div className="squad-column-title">
                    <span style={{ fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px" }}>
                      <Users size={16} color="#0284c7" />
                      {awayName}
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "var(--accent)" }}>{lineups.away.formation}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "4px" }}>ĐỘI HÌNH CHÍNH</div>
                    {lineups.away.players.map((p, idx) => (
                      <div key={idx} className="lineup-list-item">
                        <div className="player-info-cell">
                          <span className="player-num-cell">#{p.number}</span>
                          <span className="player-name-cell" style={{ fontWeight: p.isStar ? "bold" : "normal" }}>
                            {p.name} {p.isCaptain ? "(C)" : ""}
                          </span>
                        </div>
                        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                          <span className={`player-pos-badge ${p.position}`}>{p.position}</span>
                          <span className="player-rating-badge" style={{
                            background: p.rating >= 8.0 ? "rgba(16, 185, 129, 0.15)" : "rgba(255, 255, 255, 0.04)",
                            color: p.rating >= 8.0 ? "var(--primary)" : "var(--text-secondary)"
                          }}>
                            {p.rating}
                          </span>
                        </div>
                      </div>
                    ))}
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", margin: "10px 0 4px 0" }}>CẦU THỦ DỰ BỊ</div>
                    {lineups.away.substitutes.slice(0, 5).map((p, idx) => (
                      <div key={idx} className="lineup-list-item" style={{ opacity: 0.75 }}>
                        <div className="player-info-cell">
                          <span className="player-num-cell">#{p.number}</span>
                          <span>{p.name}</span>
                        </div>
                        <span className={`player-pos-badge ${p.position}`}>{p.position}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "stats" && (
            <div className="glass-panel" style={{ padding: "24px" }}>
              <h4 style={{ marginBottom: "20px" }}>Thống kê trận đấu</h4>
              
              <div className="stats-row">
                <div className="stats-labels">
                  <span>{simStats.homePossession}%</span>
                  <span>Kiểm soát bóng (Possession)</span>
                  <span>{simStats.awayPossession}%</span>
                </div>
                <div className="stats-bar-container">
                  <div className="stats-bar-home" style={{ width: `${simStats.homePossession}%` }}></div>
                  <div className="stats-bar-away" style={{ width: `${simStats.awayPossession}%` }}></div>
                </div>
              </div>

              <div className="stats-row">
                <div className="stats-labels">
                  <span>{simStats.homeShots}</span>
                  <span>Sút khung thành (Shots)</span>
                  <span>{simStats.awayShots}</span>
                </div>
                <div className="stats-bar-container">
                  <div className="stats-bar-home" style={{ width: `${(simStats.homeShots / Math.max(simStats.homeShots + simStats.awayShots, 1)) * 100}%` }}></div>
                  <div className="stats-bar-away" style={{ width: `${(simStats.awayShots / Math.max(simStats.homeShots + simStats.awayShots, 1)) * 100}%` }}></div>
                </div>
              </div>

              <div className="stats-row">
                <div className="stats-labels">
                  <span>{simStats.homeFouls}</span>
                  <span>Phạm lỗi (Fouls)</span>
                  <span>{simStats.awayFouls}</span>
                </div>
                <div className="stats-bar-container">
                  <div className="stats-bar-home" style={{ width: `${(simStats.homeFouls / Math.max(simStats.homeFouls + simStats.awayFouls, 1)) * 100}%` }}></div>
                  <div className="stats-bar-away" style={{ width: `${(simStats.awayFouls / Math.max(simStats.homeFouls + simStats.awayFouls, 1)) * 100}%` }}></div>
                </div>
              </div>

              <div className="stats-row">
                <div className="stats-labels">
                  <span>{simStats.homeCorners}</span>
                  <span>Phạt góc (Corners)</span>
                  <span>{simStats.awayCorners}</span>
                </div>
                <div className="stats-bar-container">
                  <div className="stats-bar-home" style={{ width: `${(simStats.homeCorners / Math.max(simStats.homeCorners + simStats.awayCorners, 1)) * 100}%` }}></div>
                  <div className="stats-bar-away" style={{ width: `${(simStats.awayCorners / Math.max(simStats.homeCorners + simStats.awayCorners, 1)) * 100}%` }}></div>
                </div>
              </div>

              <div className="stats-row">
                <div className="stats-labels">
                  <span>{simStats.homeSaves}</span>
                  <span>Cứu thua (Saves)</span>
                  <span>{simStats.awaySaves}</span>
                </div>
                <div className="stats-bar-container">
                  <div className="stats-bar-home" style={{ width: `${(simStats.homeSaves / Math.max(simStats.homeSaves + simStats.awaySaves, 1)) * 100}%` }}></div>
                  <div className="stats-bar-away" style={{ width: `${(simStats.awaySaves / Math.max(simStats.homeSaves + simStats.awaySaves, 1)) * 100}%` }}></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "timeline" && (
            <div className="glass-panel" style={{ padding: "24px" }}>
              <h4 style={{ marginBottom: "20px" }}>Diễn biến chi tiết</h4>
              {simEvents.length > 0 ? (
                <div className="timeline-list">
                  {simEvents.map((evt, idx) => (
                    <div key={idx} className={`timeline-item ${evt.type}`}>
                      <div className="timeline-time">{evt.minute}'</div>
                      <div className="timeline-desc">
                        <span style={{
                          color: evt.team === "home" ? "var(--primary)" : "#0284c7",
                          fontWeight: "bold",
                          marginRight: "6px"
                        }}>
                          {evt.team === "home" ? homeName : awayName}:
                        </span>
                        {evt.description}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "32px", color: "var(--text-muted)" }}>
                  Chưa có diễn biến nào. {match.time_elapsed !== "live" && "Kích hoạt Giả lập Trực tiếp để theo dõi diễn biến realtime!"}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
