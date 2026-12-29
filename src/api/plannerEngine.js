import { cityAliases, cityLabels, searchCityAliases } from "../data/plannerData.js";

export function normalizeText(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function detectCity(normalized) {
  for (const [city, aliases] of Object.entries(cityAliases)) {
    if (aliases.some((alias) => normalized.includes(alias))) return city;
  }
  return null;
}

export function resolveCity(input) {
  return detectCity(normalizeText(input));
}

const TYPO_KOTA = {
  makasar: "makassar",
  ujung: "makassar",
  jakata: "jakarta",
  yogya: "yogyakarta",
  jogjakarta: "yogyakarta",
};

export function searchCityKey(input) {
  const clean = TYPO_KOTA[normalizeText(input)] || normalizeText(input);
  return searchCityAliases[clean] || clean || "kota";
}

export function mapsLinkFor(name, address = "") {
  const query = [name, address].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

// Data contoh sengaja dimatikan: semua rekomendasi harus dari sumber asli.
export function getRecommendationCandidates() {
  return [];
}

export function getAvailableCities() {
  return Object.keys(cityLabels);
}

export { cityLabels };
