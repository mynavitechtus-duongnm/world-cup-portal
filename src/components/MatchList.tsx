import React, { useState } from "react";
import type { Match, Team } from "../api";
import { formatToUserLocalTime } from "../api";
import { Search, Calendar } from "lucide-react";

interface MatchListProps {
  matches: Match[];
  teams: Team[];
  onSelectMatch: (match: Match) => void;
  teamMap: Record<string, Team>;
}

export const MatchList: React.FC<MatchListProps> = ({
  matches,
  onSelectMatch,
  teamMap
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "live" | "finished" | "scheduled">("all");
  const [stageFilter, setStageFilter] = useState<"all" | "group" | "knockout">("all");

  const getTeamInfo = (teamId: string, label?: string) => {
    const team = teamMap[teamId];
    if (team) return { name: team.name_en, flag: team.flag };
    return { name: label || "Chưa xác định", flag: "https://flagcdn.com/w80/un.png" };
  };

  // Filter logic
  const filteredMatches = matches.filter((match) => {
    const homeTeam = getTeamInfo(match.home_team_id, match.home_team_label).name.toLowerCase();
    const awayTeam = getTeamInfo(match.away_team_id, match.away_team_label).name.toLowerCase();
    const matchesSearch = homeTeam.includes(searchQuery.toLowerCase()) || awayTeam.includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "live" && match.time_elapsed === "live") ||
      (statusFilter === "finished" && match.finished === "TRUE") ||
      (statusFilter === "scheduled" && match.finished === "FALSE" && match.time_elapsed !== "live");

    const isKnockout = match.group === "R32" || match.group === "R16" || match.group === "QF" || match.group === "SF" || match.group === "3RD" || match.group === "FINAL" || match.type !== "group";
    const matchesStage =
      stageFilter === "all" ||
      (stageFilter === "group" && !isKnockout) ||
      (stageFilter === "knockout" && isKnockout);

    return matchesSearch && matchesStatus && matchesStage;
  });

  return (
    <div className="match-list-container">
      <div className="section-header">
        <h2 className="gradient-text">Lịch thi đấu & Kết quả</h2>
        <div style={{ display: "flex", gap: "8px", alignItems: "center", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          <Calendar size={16} />
          <span>Tổng số {filteredMatches.length} trận đấu</span>
        </div>
      </div>

      {/* Filter Options */}
      <div className="glass-panel filters-bar" style={{ padding: "16px", marginBottom: "24px" }}>
        <div className="search-input-wrapper">
          <Search size={18} />
          <input
            className="search-input"
            type="text"
            placeholder="Tìm kiếm đội bóng..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <select
          className="select-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
        >
          <option value="all">Trạng thái: Tất cả</option>
          <option value="live">Đang trực tiếp (Live)</option>
          <option value="scheduled">Sắp diễn ra</option>
          <option value="finished">Đã kết thúc</option>
        </select>

        <select
          className="select-filter"
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value as any)}
        >
          <option value="all">Giai đoạn: Tất cả</option>
          <option value="group">Vòng bảng</option>
          <option value="knockout">Vòng loại trực tiếp</option>
        </select>
      </div>

      {/* Matches Grid */}
      {filteredMatches.length > 0 ? (
        <div className="match-list-grid">
          {filteredMatches.map((match) => (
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
                  alt="Home flag"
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
                    : match.finished === "TRUE"
                    ? "Kết thúc"
                    : "Sắp diễn ra"}
                </span>
              </div>

              <div className="match-team away">
                <img
                  className="team-flag-small"
                  src={getTeamInfo(match.away_team_id, match.away_team_label).flag}
                  alt="Away flag"
                />
                <span className="team-name-small">{getTeamInfo(match.away_team_id, match.away_team_label).name}</span>
              </div>

              <div className="match-card-meta">
                <span>Vòng đấu: {match.group} | Trận số: #{match.id}</span>
                <span>Thời gian: {formatToUserLocalTime(match.local_date, match.stadium_id)}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ padding: "48px", textAlign: "center", color: "var(--text-muted)" }} className="glass-panel">
          Không tìm thấy trận đấu nào khớp với bộ lọc.
        </div>
      )}
    </div>
  );
};
