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

const STADIUM_TIMEZONES: Record<string, string> = {
  "1": "-06:00", // Estadio Azteca, Mexico City
  "2": "-06:00", // Estadio Akron, Guadalajara
  "3": "-06:00", // Estadio BBVA, Monterrey
  "4": "-05:00", // AT&T Stadium, Dallas
  "5": "-05:00", // NRG Stadium, Houston
  "6": "-05:00", // GEHA Field at Arrowhead, Kansas City
  "7": "-04:00", // Mercedes-Benz Stadium, Atlanta
  "8": "-04:00", // Hard Rock Stadium, Miami
  "9": "-04:00", // Gillette Stadium, Boston
  "10": "-04:00", // Lincoln Financial Field, Philadelphia
  "11": "-04:00", // MetLife Stadium, NY/NJ
  "12": "-04:00", // BMO Field, Toronto
  "13": "-07:00", // BC Place, Vancouver
  "14": "-07:00", // Lumen Field, Seattle
  "15": "-07:00", // Levi's Stadium, San Francisco
  "16": "-07:00"  // SoFi Stadium, Los Angeles
};

export function formatToUserLocalTime(localDateStr: string, stadiumId: string): string {
  const parts = localDateStr.match(/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})$/);
  if (!parts) return localDateStr;

  const [, month, day, year, hour, minute] = parts;
  const timezoneOffset = STADIUM_TIMEZONES[stadiumId] || "-05:00"; 

  const isoStr = `${year}-${month}-${day}T${hour}:${minute}:00${timezoneOffset}`;
  const date = new Date(isoStr);
  
  if (isNaN(date.getTime())) return localDateStr;

  const pad = (n: number) => String(n).padStart(2, "0");
  const d = pad(date.getDate());
  const m = pad(date.getMonth() + 1);
  const y = date.getFullYear();
  const hh = pad(date.getHours());
  const mm = pad(date.getMinutes());
  return `${hh}:${mm} ${d}/${m}/${y}`;
}
