# Akıl Kuran API

Kur'an metni, mealler, kelime çözümlemesi, Arapça kökler (dört klasik sözlükle), kavramlar ve ilgili ayetler için ücretsiz REST API.
Belgeler: <https://akilkuran.com/docs/api> · Makine okunur şema: [`openapi.json`](openapi.json) (canlı: <https://akilkuran.com/api/v1/openapi.json>)

*English: a free REST API for the Qur'an text, translations, word-by-word analysis, Arabic roots with four classical dictionaries, concepts and related verses. See the docs link above; field names are Turkish-ASCII.*

## Başlangıç

1. <https://akilkuran.com> adresinde hesap aç, [API belgesi](https://akilkuran.com/docs/api) sayfasında **API anahtarlarım** bölümünden anahtar oluştur (`akk_…`). Anahtar yalnız bir kez gösterilir.
2. Anahtarı ortam değişkeninde sakla, koda yazma:

```bash
export AKIL_KURAN_ANAHTAR=akk_...
curl "https://akilkuran.com/api/v1/surahs/1/verses/1" -H "Authorization: Bearer $AKIL_KURAN_ANAHTAR"
```

Örnekler: [`examples/`](examples) (curl, JavaScript, Python).

## Sınırlar

Anahtar başına dakikada 60 istek (aramada 20), günde 10.000. Aşımda `429` ve `Retry-After`. Anahtar sunucu tarafında kullanılır; tarayıcıdan doğrudan çağrı için CORS açık değildir.

## Yanıt biçimi

Başarı `{ "data": …, "meta": … }`, hata `{ "error": { "code": "…", "message": "…" } }`.

## Lisans ve atıf

- Bu depodaki **örnek kod** MIT lisanslıdır ([`LICENSE`](LICENSE)).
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
