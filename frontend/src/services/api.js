// src/services/api.js

const BASE_URL = "https://api.jikan.moe/v4";

// Simple delay helper
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Fetch wrapper with retry logic for 429 errors
async function fetchWithRetry(url, retries = 3, backoff = 1000) {
  for (let i = 0; i < retries; i++) {
    const res = await fetch(url);

    if (res.status === 429) {
      console.warn(`⏳ Rate limited (429). Retrying in ${backoff}ms...`);
      await delay(backoff);
      backoff *= 2; // exponential backoff
      continue;
    }

    if (!res.ok) {
      throw new Error(`API Error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    return data.data || [];
  }
  throw new Error("API failed after retries.");
}

// 🔎 Search anime by query
export async function searchAnime(query) {
  return fetchWithRetry(`${BASE_URL}/anime?q=${encodeURIComponent(query)}&limit=12`);
}

// 📺 Get top anime
export async function getTopAnime(limit = 10) {
  return fetchWithRetry(`${BASE_URL}/top/anime?limit=${limit}`);
}

// 🌸 Get anime by genre
export async function getAnimeByGenre(genreId, limit = 8) {
  return fetchWithRetry(`${BASE_URL}/anime?genres=${genreId}&limit=${limit}`);
}

// 🕒 Get current season anime
export async function getSeasonNow(limit = 10) {
  return fetchWithRetry(`${BASE_URL}/seasons/now?limit=${limit}`);
}

// ⭐ Get anime by popularity
export async function getPopularAnime(limit = 12) {
  return fetchWithRetry(`${BASE_URL}/top/anime?filter=bypopularity&limit=${limit}`);
}

// 🎞️ Get classic anime by date range
export async function getClassicAnime(limit = 8) {
  return fetchWithRetry(`${BASE_URL}/anime?start_date=1990-01-01&end_date=2010-01-01&limit=${limit}`);
}

// 🗂️ Filter anime with dynamic params
export async function filterAnime(filters = {}) {
  const queryParams = new URLSearchParams(filters).toString();
  return fetchWithRetry(`${BASE_URL}/anime?${queryParams}&limit=20`);
}
// 📰 Get anime news (single or multiple IDs)
export async function getAnimeNews(animeIds = [1]) {
  const ids = Array.isArray(animeIds) ? animeIds : [animeIds];
  const allNews = [];

  for (const id of ids) {
    const news = await fetchWithRetry(`${BASE_URL}/anime/${id}/news`);
    allNews.push(...news);
  }

  return allNews;
}



