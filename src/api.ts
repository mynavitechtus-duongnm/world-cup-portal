export interface Team {
  id: string;
  name_en: string;
  name_fa?: string;
  flag: string;
  fifa_code: string;
  iso2: string;
  groups: string;
}

export interface Match {
  _id: string;
  id: string;
  home_team_id: string;
  away_team_id: string;
  home_score: string;
  away_score: string;
  home_scorers: string | null;
  away_scorers: string | null;
  group: string;
  matchday: string;
  local_date: string; // MM/DD/YYYY HH:mm
  stadium_id: string;
  finished: string; // "TRUE" or "FALSE"
  time_elapsed: string; // "notstarted", "live", "finished", etc.
  type: string;
  home_team_name_en?: string;
  away_team_name_en?: string;
  home_team_label?: string;
  away_team_label?: string;
}

export interface GroupTeam {
  team_id: string;
  mp: string;
  w: string;
  l: string;
  d: string;
  pts: string;
  gf: string;
  ga: string;
  gd: string;
}

export interface Group {
  _id: string;
  name: string;
  teams: GroupTeam[];
}

export interface Stadium {
  _id: string;
  id: string;
  name_en: string;
  fifa_name: string;
  city_en: string;
  country_en: string;
  capacity: number;
  region: string;
}

export interface NewsItem {
  title: string;
  pubDate: string;
  link: string;
  guid: string;
  thumbnail: string;
  description: string;
  content: string;
}

const isDev = import.meta.env.DEV;
const API_BASE = isDev
  ? "/api-worldcup/get"
  : "https://corsproxy.io/?https://worldcup26.ir/get";

export async function fetchTeams(): Promise<Team[]> {
  const res = await fetch(`${API_BASE}/teams`);
  if (!res.ok) throw new Error("Failed to fetch teams");
  const data = await res.json();
  return data.teams || [];
}

export async function fetchMatches(): Promise<Match[]> {
  const res = await fetch(`${API_BASE}/games`);
  if (!res.ok) throw new Error("Failed to fetch matches");
  const data = await res.json();
  return data.games || [];
}

export async function fetchGroups(): Promise<Group[]> {
  const res = await fetch(`${API_BASE}/groups`);
  if (!res.ok) throw new Error("Failed to fetch groups");
  const data = await res.json();
  return data.groups || [];
}

export async function fetchStadiums(): Promise<Stadium[]> {
  const res = await fetch(`${API_BASE}/stadiums`);
  if (!res.ok) throw new Error("Failed to fetch stadiums");
  const data = await res.json();
  return data.stadiums || [];
}

export async function fetchNews(): Promise<NewsItem[]> {
  const rssUrl = "https://vnexpress.net/rss/the-thao.rss";
  const proxyUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
  const res = await fetch(proxyUrl);
  if (!res.ok) throw new Error("Failed to fetch news");
  const data = await res.json();
  return data.items || [];
}
