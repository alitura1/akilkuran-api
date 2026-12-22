# Python 3.9+  ·  pip install requests  ·  AKIL_KURAN_ANAHTAR=akk_... python ornek.py
import os
import requests

TABAN = os.environ.get("AKIL_KURAN_TABAN", "https://akilkuran.com/api/v1")
anahtar = os.environ["AKIL_KURAN_ANAHTAR"]


def al(yol, **sorgu):
    yanit = requests.get(TABAN + yol, params=sorgu, headers={"Authorization": f"Bearer {anahtar}"}, timeout=30)
    if yanit.status_code == 429:
        raise RuntimeError(f"Hız sınırı: {yanit.headers.get('Retry-After', '?')} sn sonra dene")
    govde = yanit.json()
    if not yanit.ok:
        raise RuntimeError(f"{govde['error']['code']}: {govde['error']['message']}")
    return govde


ayet = al("/surahs/1/verses/1")["data"]
print(ayet["arapca"], "—", ayet["okunus"])

kok = al("/roots/Alh")["data"]
print("Alh:", kok["toplam_gecis"], "geçiş,", kok["ayet_sayisi"], "ayet")

arama = al("/search", q="sabır")
print("arama sonuçları:", arama["meta"]["toplam"])
