import test from "node:test";
import assert from "node:assert/strict";
import { diLuarTopik } from "./topik.js";

test("menolak pertanyaan di luar perjalanan", () => {
  for (const teks of [
    "hukum sholat wajib",
    "apa hukumnya puasa",
    "buatkan kode python",
    "bantuin pr dong",
  ]) {
    assert.equal(diLuarTopik(teks), true, teks);
  }
});

test("meloloskan pertanyaan perjalanan", () => {
  for (const teks of [
    "masjid bagus di Bandung",
    "tata cara sholat saat perjalanan jauh",
    "wisata religi di Demak",
    "trip 3 hari ke Bali",
  ]) {
    assert.equal(diLuarTopik(teks), false, teks);
  }
});
