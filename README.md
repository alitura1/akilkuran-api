# Akıl Kuran API

Kur'an metni, mealler, kelime çözümlemesi, Arapça kökler (dört klasik sözlükle), kavramlar ve ilgili ayetler için **ücretsiz** REST API ve MCP sunucusu.

- Taban adres: `https://akilkuran.com/api/v1`
- MCP adresi: `https://akilkuran.com/api/mcp`
- Belgeler: <https://akilkuran.com/docs/api> · MCP rehberi: <https://akilkuran.com/docs/mcp>
- Makine okunur şema: [`openapi.json`](openapi.json) (canlı: <https://akilkuran.com/api/v1/openapi.json>)
- Site: <https://akilkuran.com> · İletişim: destek@akilkuran.com

> **Önemli:** API ücretsizdir ama **anahtar gerekir** (`akk_…`). Anahtar akilkuran.com hesabından oluşturulur. Anahtarsız istek `401` döner.

[Türkçe](#türkçe) · [English](#english)

# Türkçe

## Başlangıç

1. <https://akilkuran.com> adresinde hesap aç, [API belgesi](https://akilkuran.com/docs/api) sayfasında **API anahtarlarım** bölümünden anahtar oluştur (`akk_…`). Anahtar yalnız bir kez gösterilir.
2. Anahtarı ortam değişkeninde sakla, koda yazma:

```bash
export AKIL_KURAN_ANAHTAR=akk_...
curl "https://akilkuran.com/api/v1/surahs/1/verses/1" -H "Authorization: Bearer $AKIL_KURAN_ANAHTAR"
```

Örnekler: [`examples/`](examples) (bash/curl, Node.js, Python).

### Örnek yanıt

Aşağıdaki yanıt, site belgesindeki örnektir (kısaltılmış; `…` gerçek yanıtta dolu gelen alanları gösterir). Alan adları Türkçe, ASCII harflidir.

```json
{
  "data": {
    "sure": { "id": 1, "ad": "Fâtiha" },
    "ayet": 1,
    "arapca": "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    "okunus": "Bismillâhirrahmânirrahîm",
    "meal": { "yazar_id": "…", "yazar": "…", "metin": "…" },
    "kokler": ["Alh", "…"],
    "kunye": { "…": "…" }
  }
}
```

Diğer uçlar: `/surahs`, `/surahs/{id}`, `/surahs/{id}/verses/{n}/translations`, `/surahs/{id}/verses/{n}/words`, `/roots`, `/roots/{latin}`, `/roots/{latin}/verses`, `/concepts`, `/concepts/{slug}`, `/verses/{sure}/{ayet}/related`, `/authors`, `/search`. Ayrıntı için belgeler ve `openapi.json`.

## Sınırlar

Anahtar başına dakikada 60 istek (aramada 20), günde 10.000. Aşımda `429` ve `Retry-After`. Anahtar sunucu tarafında kullanılır; tarayıcıdan doğrudan çağrı için CORS açık değildir.

## Yanıt biçimi

Başarı `{ "data": …, "meta": … }`, hata `{ "error": { "code": "…", "message": "…" } }`.

## Lisans ve atıf

- Bu depodaki **örnek kod** MIT lisanslıdır ([`LICENSE`](LICENSE)). **Veri** bu lisansın kapsamında değildir; veri lisansı sitedeki koşullara tabidir.
- **Ticari kullanım serbesttir.** API'yi ticari olsun olmasın her projede ücretsiz kullanabilirsin. Kaynak göstermek zorunludur: Akıl Kuran'ı (akilkuran.com) ve kullandığın mealin yazarını, kullanıcıların görebileceği bir yerde belirt.
- **Veri** için [`VERI-ATFI.md`](VERI-ATFI.md) dosyasına bak: meallerin hakları sahiplerine aittir, alıntıda yazar adı belirtilmelidir; kelime çözümü Quranic Arabic Corpus atfı taşır (her yanıtta `kunye`).
- Kötüye kullanımda anahtar iptal edilebilir.

## Yapay zekâ asistanları için MCP

Uzak MCP sunucusu canlı: `https://akilkuran.com/api/mcp` (aynı API anahtarıyla, `Authorization: Bearer akk_…`). 12 salt okuma aracı: ayet, kelime çözümü, mealler, kök (dört klasik sözlük), kavramlar, ilgili ayetler, arama. Kurulum ve araç listesi: <https://akilkuran.com/docs/mcp>.

Aşağıdaki ayarlar için anahtarı `AKIL_KURAN_ANAHTAR` ortam değişkenine koy. Her istemcide adres aynıdır; kimlik `Authorization: Bearer` başlığıyla gider.

**Claude Code**
```bash
claude mcp add --transport http akilkuran https://akilkuran.com/api/mcp --header "Authorization: Bearer $AKIL_KURAN_ANAHTAR"
```

**Cursor** (`mcp.json`)
```json
{ "mcpServers": { "akilkuran": { "url": "https://akilkuran.com/api/mcp", "headers": { "Authorization": "Bearer akk_…" } } } }
```

**VS Code / GitHub Copilot** (`.vscode/mcp.json`)
```json
{ "servers": { "akilkuran": { "type": "http", "url": "https://akilkuran.com/api/mcp", "headers": { "Authorization": "Bearer akk_…" } } } }
```

**Windsurf** (`~/.codeium/windsurf/mcp_config.json`)
```json
{ "mcpServers": { "akilkuran": { "serverUrl": "https://akilkuran.com/api/mcp", "headers": { "Authorization": "Bearer akk_…" } } } }
```

**Codex CLI** (`~/.codex/config.toml`)
```toml
[mcp_servers.akilkuran]
url = "https://akilkuran.com/api/mcp"
bearer_token_env_var = "AKIL_KURAN_ANAHTAR"
```

**Gemini CLI** (`settings.json`)
```json
{ "mcpServers": { "akilkuran": { "httpUrl": "https://akilkuran.com/api/mcp", "headers": { "Authorization": "Bearer akk_…" } } } }
```

**Yalnız komut (stdio) çalıştıran istemciler, ör. Claude Desktop** — `mcp-remote` köprüsüyle (Node.js gerekir; köprü ile araç çağrısı denendi):
```json
{ "mcpServers": { "akilkuran": { "command": "npx", "args": ["-y", "mcp-remote", "https://akilkuran.com/api/mcp", "--header", "Authorization:${AKIL_KURAN_BASLIK}"], "env": { "AKIL_KURAN_BASLIK": "Bearer akk_…" } } } }
```

Claude.ai ve ChatGPT'nin "özel bağlayıcı" ekranları şimdilik yalnız OAuth ister; anahtarlı bağlantı orada kullanılamaz. Özel başlık gönderebilen her MCP istemcisi bağlanabilir (Streamable HTTP, yalnız JSON yanıt, oturumsuz).

**Meal tercihi:** `ayet_mealleri` ve `author` verilmeyen çağrılar, anahtarın sahibinin sitede seçtiği varsayılan ve karşılaştırma mealini kullanır; seçim yoksa sitenin varsayılanı.

---

# English

A **free** REST API and remote MCP server for the Qur'an text, Turkish translations (meal), word-by-word analysis, Arabic roots with four classical dictionaries (Lisan al-Arab, Kitab al-Ayn, Maqayis al-Lugha, al-Mufradat), concepts and related verses. The site and field names are Turkish; field names are ASCII (`arapca`, `okunus`, `meal`, `kokler`).

- Base URL: `https://akilkuran.com/api/v1` (HTTPS, JSON, `GET` only)
- Auth: **API key required**, free. Create an account at <https://akilkuran.com>, then generate a key (`akk_…`) under "API anahtarlarım" in the [API docs](https://akilkuran.com/docs/api). It is shown once. Send it as `Authorization: Bearer akk_…`. Requests without a key return `401`.
- Server-side use only: CORS is **not** enabled, so do not call the API from a browser with your key.
- Rate limits (per key): 60 requests/minute (20/minute for `/search`), 10,000/day (resets at UTC midnight). `429` with `Retry-After` when exceeded; `X-RateLimit-*` headers on every response.
- **Commercial use is allowed.** You can use the API for free in commercial and non-commercial projects. Attribution is required: credit Akıl Kuran (akilkuran.com) and the translator of any translation you show, where your users can see it. This does not cover the translators' own rights; if you publish a translation in a commercial product, follow its author's or publisher's terms too.
- Responses: success `{ "data": …, "meta": … }`, error `{ "error": { "code": "…", "message": "…" } }`.

```bash
export AKIL_KURAN_ANAHTAR=akk_...
curl "https://akilkuran.com/api/v1/surahs/1/verses/1" -H "Authorization: Bearer $AKIL_KURAN_ANAHTAR"
```

```js
// Node 18+
const r = await fetch('https://akilkuran.com/api/v1/surahs/1/verses/1', {
  headers: { Authorization: `Bearer ${process.env.AKIL_KURAN_ANAHTAR}` },
});
console.log((await r.json()).data.arapca);
```

```python
import os, requests
r = requests.get("https://akilkuran.com/api/v1/surahs/1/verses/1",
                 headers={"Authorization": f"Bearer {os.environ['AKIL_KURAN_ANAHTAR']}"}, timeout=30)
print(r.json()["data"]["arapca"])
```

See the Turkish section above for the sample response. Runnable scripts are in [`examples/`](examples).

**MCP:** the remote server `https://akilkuran.com/api/mcp` (Streamable HTTP, JSON responses, stateless, same API key as a Bearer header) exposes 12 read-only tools: verse, word analysis, translations, root (four classical dictionaries), concepts, related verses and search. Client configuration for Claude Code, Cursor, VS Code, Windsurf, Codex CLI, Gemini CLI and a `mcp-remote` bridge for stdio-only clients (e.g. Claude Desktop) is in the Turkish section above and in the [MCP guide](https://akilkuran.com/docs/mcp). Claude.ai and ChatGPT custom connectors currently require OAuth and cannot use key-based servers.

**License and attribution:** the example **code** in this repository is MIT licensed. The **data** is *not* covered by that license; it is subject to the terms on the site. Translations belong to their authors/publishers: name the author when quoting (each translation carries an `atif` field). Word analysis is based on the Quranic Arabic Corpus (Kais Dukes, University of Leeds); keep the `kunye` attribution where you display it. See [`VERI-ATFI.md`](VERI-ATFI.md). Keys of abusive clients may be revoked.

