// NOTE: Team1 historically used `VITE_TEAM1_API_BASE_URL`. To align with the
// shared instructions we now prefer `VITE_API_BASE_URL` but keep the legacy key
// as a fallback so existing .env files continue to work.
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_TEAM1_API_BASE_URL ||
  "https://todu.mn/bs/lms/v1"
).replace(/\/$/, "");

// Key names are scoped to Team1 to avoid clashing with other demo apps in this repo.
export const ACCESS_TOKEN_KEY = "team1_access_token";
export const REFRESH_TOKEN_KEY = "team1_refresh_token";
