#!/usr/bin/env bash
# Kullanım: AKIL_KURAN_ANAHTAR=akk_... ./ornek.sh
set -euo pipefail
T="${AKIL_KURAN_TABAN:-https://akilkuran.com/api/v1}"
H="Authorization: Bearer ${AKIL_KURAN_ANAHTAR:?AKIL_KURAN_ANAHTAR tanımlı değil}"
curl -sS "$T/surahs/1/verses/1" -H "$H"                      # tek ayet
curl -sS "$T/surahs/1/verses/1/words" -H "$H"                # kelime kelime + kök
curl -sS "$T/roots/Alh" -H "$H"                              # kök + dört klasik sözlük
curl -sS -G "$T/search" --data-urlencode "q=sabır" -H "$H"   # arama (q en az 3 karakter)
