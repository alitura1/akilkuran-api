# Değişiklik günlüğü

## 2026-11-27 (2)
- **Varsayılan meal artık dinamik:** `author` verilmezse anahtarın sahibinin sitede seçtiği varsayılan meal, yoksa sitenin varsayılan meali gelir (eskiden sabit bir meal geliyordu).
- **`translations` artık karşılaştırma kümesini verir:** sahibin seçtiği karşılaştırma mealleri, yoksa sitenin varsayılan karşılaştırma kümesi. Eski davranış (yayındaki bütün mealler) için `?set=all`. Yanıt `meta.kume_kaynagi` (`kullanici` | `site` | `tumu`) taşır.
- `GET /authors`: her öğede `karsilastirma` alanı; `meta` içinde `varsayilan_kaynagi`, `karsilastirma_kaynagi`.
- MCP `ayet_mealleri`: `tum` parametresi.

## 2026-11-27
- MCP sunucusu: `https://akilkuran.com/api/mcp` (12 araç).
- Yanıtlarda `X-RateLimit-*`, `Retry-After`, `X-API-Version` başlıkları.
- Sözlük: kök maddesi seçiminde aranan kelimenin kendisi öne alındı.

## v1 — 2026-11-27
İlk yayın: `surahs`, `verses`, `translations`, `words`, `roots` (+ `verses`), `concepts`, `related`, `authors`, `search`, `openapi.json`. Anahtar başına dakikada 60 / günde 10.000 istek.
