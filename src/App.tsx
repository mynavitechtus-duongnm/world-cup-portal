import { useState, useEffect } from "react";
import {
  fetchMatches,
  fetchTeams,
  fetchGroups,
  fetchStadiums,
  fetchNews
} from "./api";
import type { Match, Team, Group, Stadium, NewsItem } from "./api";
import { generateLineups } from "./squadData";
import { Navbar } from "./components/Navbar";
import { Dashboard } from "./components/Dashboard";
import { MatchList } from "./components/MatchList";
import { MatchDetail } from "./components/MatchDetail";
import { NewsCenter } from "./components/NewsCenter";
import { AlertCircle, RotateCcw, X, Clock } from "lucide-react";

interface SimState {
  matchId: string;
  time: number;
  homeScore: number;
  awayScore: number;
  stats: {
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
  events: {
    minute: number;
    type: "goal" | "card-yellow" | "card-red" | "sub";
    team: "home" | "away";
    description: string;
  }[];
}

function App() {
  const [currentTab, setCurrentTab] = useState<"dashboard" | "matches" | "news">("dashboard");
  const [matches, setMatches] = useState<Match[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [, setStadiums] = useState<Stadium[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Selected views
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  // Simulation State Map
  const [simulators, setSimulators] = useState<Record<string, SimState>>({});

  // Maps for fast lookup
  const [teamMap, setTeamMap] = useState<Record<string, Team>>({});
  const [stadiumMap, setStadiumMap] = useState<Record<string, Stadium>>({});

  // Fetch initial data
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [fetchedMatches, fetchedTeams, fetchedGroups, fetchedStadiums, fetchedNews] = await Promise.all([
          fetchMatches(),
          fetchTeams(),
          fetchGroups(),
          fetchStadiums(),
          fetchNews()
        ]);

        setMatches(fetchedMatches);
        setTeams(fetchedTeams);
        const sortedGroups = fetchedGroups.sort((a, b) => a.name.localeCompare(b.name));
        setGroups(sortedGroups);
        setStadiums(fetchedStadiums);
        setNews(fetchedNews);

        // Build maps
        const tMap: Record<string, Team> = {};
        fetchedTeams.forEach((t) => {
          tMap[t.id] = t;
        });
        setTeamMap(tMap);

        const sMap: Record<string, Stadium> = {};
        fetchedStadiums.forEach((s) => {
          sMap[s.id] = s;
        });
        setStadiumMap(sMap);

        setError(null);
      } catch (err: any) {
        console.error(err);
        setError("Không thể kết nối với máy chủ API. Vui lòng kiểm tra lại đường truyền mạng.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Simulator interval loop
  useEffect(() => {
    const interval = setInterval(() => {
      const activeMatchIds = Object.keys(simulators);
      if (activeMatchIds.length === 0) return;

      setSimulators((prev) => {
        const next = { ...prev };
        let standingsUpdated = false;

        activeMatchIds.forEach((id) => {
          const sim = next[id];
          if (sim.time >= 90) {
            return;
          }

          // Game still going on. Advance minute by 4
          const newTime = Math.min(sim.time + 4, 90);
          const newStats = { ...sim.stats };

          // Small drift in stats
          newStats.homePossession = Math.max(30, Math.min(70, sim.stats.homePossession + (Math.random() > 0.5 ? 2 : -2)));
          newStats.awayPossession = 100 - newStats.homePossession;

          const newEvents = [...sim.events];
          let newHomeScore = sim.homeScore;
          let newAwayScore = sim.awayScore;

          // Determine teams names for event logging
          const matchDetails = matches.find((m) => m.id === id);
          const homeTName = teamMap[matchDetails?.home_team_id || ""]?.name_en || matchDetails?.home_team_label || "Home";
          const awayTName = teamMap[matchDetails?.away_team_id || ""]?.name_en || matchDetails?.away_team_label || "Away";

          const homeSquad = generateLineups(homeTName, awayTName, true).home.players;
          const awaySquad = generateLineups(homeTName, awayTName, true).away.players;

          // Event generation
          const rand = Math.random();
          if (rand < 0.05) {
            // GOAL!
            const isHomeGoal = Math.random() > 0.45; // slightly home bias
            const goalScorer = isHomeGoal
              ? homeSquad[Math.floor(Math.random() * homeSquad.length)]
              : awaySquad[Math.floor(Math.random() * awaySquad.length)];

            if (isHomeGoal) {
              newHomeScore += 1;
              newStats.homeShots += 1;
              newEvents.push({
                minute: newTime,
                type: "goal",
                team: "home",
                description: `VÀOOO! ${goalScorer.name} (#${goalScorer.number}) ghi bàn thắng đẹp mắt đưa tỉ số lên ${newHomeScore} - ${newAwayScore}`
              });
            } else {
              newAwayScore += 1;
              newStats.awayShots += 1;
              newEvents.push({
                minute: newTime,
                type: "goal",
                team: "away",
                description: `VÀOOO! ${goalScorer.name} (#${goalScorer.number}) dứt điểm chuẩn xác lập công gỡ hòa/vươn lên ${newHomeScore} - ${newAwayScore}`
              });
            }
          } else if (rand < 0.12) {
            // Shot but no goal
            const isHomeShot = Math.random() > 0.5;
            if (isHomeShot) {
              newStats.homeShots += 1;
              if (Math.random() > 0.5) newStats.awaySaves += 1;
            } else {
              newStats.awayShots += 1;
              if (Math.random() > 0.5) newStats.homeSaves += 1;
            }
          } else if (rand < 0.18) {
            // Foul / Card
            const isHomeFoul = Math.random() > 0.5;
            const cardRand = Math.random();
            const badPlayer = isHomeFoul
              ? homeSquad[Math.floor(Math.random() * homeSquad.length)]
              : awaySquad[Math.floor(Math.random() * awaySquad.length)];

            if (isHomeFoul) {
              newStats.homeFouls += 1;
            } else {
              newStats.awayFouls += 1;
            }

            if (cardRand < 0.3) {
              // Yellow card
              newEvents.push({
                minute: newTime,
                type: "card-yellow",
                team: isHomeFoul ? "home" : "away",
                description: `Thẻ vàng 🟨 dành cho ${badPlayer.name} (#${badPlayer.number}) sau pha va chạm quyết liệt.`
              });
            } else if (cardRand < 0.05) {
              // Red card
              newEvents.push({
                minute: newTime,
                type: "card-red",
                team: isHomeFoul ? "home" : "away",
                description: `Thẻ đỏ trực tiếp 🟥! Trọng tài truất quyền thi đấu của ${badPlayer.name} (#${badPlayer.number}) vì hành vi phi thể thao.`
              });
            }
          } else if (rand < 0.24) {
            // Corner
            if (Math.random() > 0.5) {
              newStats.homeCorners += 1;
            } else {
              newStats.awayCorners += 1;
            }
          } else if (rand < 0.28) {
            // Substitution
            const isHomeSub = Math.random() > 0.5;
            const squadObj = generateLineups(homeTName, awayTName, true);
            const playerOut = isHomeSub
              ? squadObj.home.players[Math.floor(Math.random() * squadObj.home.players.length)]
              : squadObj.away.players[Math.floor(Math.random() * squadObj.away.players.length)];
            const playerIn = isHomeSub
              ? squadObj.home.substitutes[Math.floor(Math.random() * squadObj.home.substitutes.length)]
              : squadObj.away.substitutes[Math.floor(Math.random() * squadObj.away.substitutes.length)];

            newEvents.push({
              minute: newTime,
              type: "sub",
              team: isHomeSub ? "home" : "away",
              description: `Thay người 🔄: ${playerIn.name} vào sân thay cho ${playerOut.name}.`
            });
          }
          if (newTime === 90) {
            newEvents.push({
              minute: 90,
              type: "sub",
              team: "home",
              description: "HẾT GIỜ! Trọng tài nổi còi mãn cuộc kết thúc trận đấu."
            });

            // Update the match in matches state
            setMatches((currMatches) =>
              currMatches.map((m) => {
                if (m.id === id) {
                  return {
                    ...m,
                    home_score: String(newHomeScore),
                    away_score: String(newAwayScore),
                    finished: "TRUE",
                    time_elapsed: "finished"
                  };
                }
                return m;
              })
            );

            // Update standings once
            if (!standingsUpdated) {
              const matchObj = matches.find((m) => m.id === id);
              if (matchObj) {
                updateStandings(matchObj.group, matchObj.home_team_id, matchObj.away_team_id, newHomeScore, newAwayScore);
              }
              standingsUpdated = true;
            }

            // If match detail modal is open, refresh it
            setSelectedMatch((curr) => {
              if (curr && curr.id === id) {
                return {
                  ...curr,
                  home_score: String(newHomeScore),
                  away_score: String(newAwayScore),
                  finished: "TRUE",
                  time_elapsed: "finished"
                };
              }
              return curr;
            });
          }

          next[id] = {
            ...sim,
            time: newTime,
            homeScore: newHomeScore,
            awayScore: newAwayScore,
            stats: newStats,
            events: newEvents
          };

          // Synchronize score/time updates to the matches list in real time
          setMatches((currMatches) =>
            currMatches.map((m) => {
              if (m.id === id) {
                return {
                  ...m,
                  home_score: String(newHomeScore),
                  away_score: String(newAwayScore),
                  time_elapsed: "live"
                };
              }
              return m;
            })
          );
        });

        return next;
      });
    }, 3000); // 3 seconds represents 4 minutes of the match

    return () => clearInterval(interval);
  }, [simulators, matches]);

  const updateStandings = (groupName: string, homeId: string, awayId: string, homeScore: number, awayScore: number) => {
    setGroups((prevGroups) => {
      return prevGroups.map((g) => {
        if (g.name !== groupName) return g;

        const updatedTeams = g.teams.map((t) => {
          const isHome = t.team_id === homeId;
          const isAway = t.team_id === awayId;

          if (!isHome && !isAway) return t;

          const mp = parseInt(t.mp) + 1;
          let gf = parseInt(t.gf);
          let ga = parseInt(t.ga);
          let w = parseInt(t.w);
          let d = parseInt(t.d);
          let l = parseInt(t.l);
          let pts = parseInt(t.pts);

          if (isHome) {
            gf += homeScore;
            ga += awayScore;
            if (homeScore > awayScore) {
              w += 1;
              pts += 3;
            } else if (homeScore < awayScore) {
              l += 1;
            } else {
              d += 1;
              pts += 1;
            }
          } else {
            gf += awayScore;
            ga += homeScore;
            if (awayScore > homeScore) {
              w += 1;
              pts += 3;
            } else if (awayScore < homeScore) {
              l += 1;
            } else {
              d += 1;
              pts += 1;
            }
          }

          const gd = gf - ga;

          return {
            ...t,
            mp: String(mp),
            w: String(w),
            d: String(d),
            l: String(l),
            gf: String(gf),
            ga: String(ga),
            gd: String(gd),
            pts: String(pts)
          };
        });

        return {
          ...g,
          teams: updatedTeams
        };
      });
    });
  };

  const handleStartSimulation = (matchId: string) => {
    setSimulators((prev) => {
      if (prev[matchId]) return prev; // already running

      // Init simulation state
      return {
        ...prev,
        [matchId]: {
          matchId,
          time: 0,
          homeScore: 0,
          awayScore: 0,
          stats: {
            homePossession: 50,
            awayPossession: 50,
            homeShots: 0,
            awayShots: 0,
            homeFouls: 0,
            awayFouls: 0,
            homeCorners: 0,
            awayCorners: 0,
            homeSaves: 0,
            awaySaves: 0
          },
          events: [
            {
              minute: 0,
              type: "sub",
              team: "home",
              description: "Trận đấu bắt đầu! Tiếng còi khai cuộc vang lên."
            }
          ]
        }
      };
    });

    setMatches((currMatches) =>
      currMatches.map((m) => {
        if (m.id === matchId) {
          return {
            ...m,
            time_elapsed: "live"
          };
        }
        return m;
      })
    );

    // If modal is open, update selectedMatch reference
    setSelectedMatch((curr) => {
      if (curr && curr.id === matchId) {
        return {
          ...curr,
          time_elapsed: "live"
        };
      }
      return curr;
    });
  };

  const handleToggleSimulation = (matchId: string) => {
    if (simulators[matchId]) {
      // Pause/Stop simulation
      setSimulators((prev) => {
        const next = { ...prev };
        delete next[matchId];
        return next;
      });
      setMatches((currMatches) =>
        currMatches.map((m) => {
          if (m.id === matchId) {
            return {
              ...m,
              time_elapsed: "notstarted"
            };
          }
          return m;
        })
      );
      setSelectedMatch((curr) => {
        if (curr && curr.id === matchId) {
          return {
            ...curr,
            time_elapsed: "notstarted"
          };
        }
        return curr;
      });
    } else {
      handleStartSimulation(matchId);
    }
  };

  const liveMatchesCount = Object.keys(simulators).length;

  if (loading) {
    return (
      <div className="app-container" style={{ justifyContent: "center", alignItems: "center" }}>
        <div className="loading-container">
          <div className="spinner"></div>
          <h2 style={{ fontSize: "1.2rem", fontWeight: "600", fontFamily: "var(--font-display)" }}>
            Đang tải dữ liệu World Cup...
          </h2>
          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Kết nối máy chủ và phân tích dữ liệu giải đấu
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container" style={{ justifyContent: "center", alignItems: "center" }}>
        <div className="glass-panel error-card">
          <AlertCircle size={40} color="var(--danger)" style={{ marginBottom: "16px" }} />
          <h2 style={{ marginBottom: "8px" }}>Lỗi hệ thống</h2>
          <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "20px" }}>{error}</p>
          <button
            className="sim-btn"
            style={{ margin: "0 auto", display: "flex", alignItems: "center", gap: "6px" }}
            onClick={() => window.location.reload()}
          >
            <RotateCcw size={14} /> Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        liveMatchesCount={liveMatchesCount}
      />

      <main className="main-content">
        {currentTab === "dashboard" && (
          <Dashboard
            matches={matches}
            teams={teams}
            groups={groups}
            news={news}
            onSelectMatch={setSelectedMatch}
            onSelectNews={setSelectedNews}
            onStartSimulation={handleStartSimulation}
            teamMap={teamMap}
            stadiumMap={stadiumMap}
            onViewAllMatches={() => setCurrentTab("matches")}
          />
        )}

        {currentTab === "matches" && (
          <MatchList
            matches={matches}
            teams={teams}
            onSelectMatch={setSelectedMatch}
            teamMap={teamMap}
          />
        )}

        {currentTab === "news" && (
          <NewsCenter news={news} onSelectNews={setSelectedNews} />
        )}
      </main>

      {/* Match Detail Modal Overlay */}
      {selectedMatch && (
        <MatchDetail
          match={selectedMatch}
          teamMap={teamMap}
          stadiumName={stadiumMap[selectedMatch.stadium_id]?.name_en || `Sân vận động ${selectedMatch.stadium_id}`}
          onClose={() => setSelectedMatch(null)}
          isSimulating={!!simulators[selectedMatch.id] && simulators[selectedMatch.id].time < 90}
          onToggleSim={handleToggleSimulation}
          simTime={simulators[selectedMatch.id]?.time || 0}
          simHomeScore={simulators[selectedMatch.id]?.homeScore ?? 0}
          simAwayScore={simulators[selectedMatch.id]?.awayScore ?? 0}
          simStats={
            simulators[selectedMatch.id]?.stats || {
              homePossession: 50,
              awayPossession: 50,
              homeShots: 0,
              awayShots: 0,
              homeFouls: 0,
              awayFouls: 0,
              homeCorners: 0,
              awayCorners: 0,
              homeSaves: 0,
              awaySaves: 0
            }
          }
          simEvents={simulators[selectedMatch.id]?.events || []}
        />
      )}

      {/* News Article Modal Overlay */}
      {selectedNews && (
        <div className="modal-overlay" onClick={() => setSelectedNews(null)}>
          <div className="glass-panel modal-content" style={{ maxWidth: "720px" }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontSize: "1.1rem" }}>Tin tức Thể thao</h3>
              <button className="modal-close-btn" onClick={() => setSelectedNews(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="tab-pane-content" style={{ maxHeight: "75vh", overflowY: "auto" }}>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "12px", lineHeight: "1.3" }}>
                {selectedNews.title}
              </h2>
              <div style={{ display: "flex", gap: "8px", alignItems: "center", color: "var(--text-muted)", fontSize: "0.8rem", marginBottom: "20px" }}>
                <Clock size={12} />
                <span>{selectedNews.pubDate}</span>
                <span>•</span>
                <span style={{ color: "var(--primary)", fontWeight: "bold" }}>VnExpress Sports</span>
              </div>

              {/* Description & Rich content html parser */}
              <div
                className="news-modal-body"
                dangerouslySetInnerHTML={{
                  __html: selectedNews.content || selectedNews.description
                }}
              />

              <div style={{ marginTop: "24px", display: "flex", justifyContent: "flex-end" }}>
                <a
                  href={selectedNews.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sim-btn"
                  style={{ textDecoration: "none", color: "#fff", display: "inline-flex", alignItems: "center" }}
                >
                  Xem bài viết gốc trên VnExpress
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer style={{ borderTop: "1px solid var(--border-glass)", padding: "24px", textAlign: "center", fontSize: "0.8rem", color: "var(--text-muted)" }}>
        <p>© 2026 World Cup Match Portal. Giao diện được thiết kế hiện đại, cập nhật dữ liệu Realtime.</p>
        <p style={{ marginTop: "4px" }}>Dữ liệu giải đấu cung cấp bởi worldcup26.ir & VnExpress RSS.</p>
      </footer>
    </div>
  );
}

export default App;
