// Node 18+  ·  AKIL_KURAN_ANAHTAR=akk_... node ornek.mjs  (AKIL_KURAN_TABAN: isteğe bağlı, yerel sahte sunucu için)
const TABAN = process.env.AKIL_KURAN_TABAN ?? 'https://akilkuran.com/api/v1';
const anahtar = process.env.AKIL_KURAN_ANAHTAR;
if (!anahtar) throw new Error('AKIL_KURAN_ANAHTAR tanımlı değil');

async function al(yol, sorgu = {}) {
  const url = new URL(TABAN + yol);
  for (const [k, v] of Object.entries(sorgu)) url.searchParams.set(k, String(v));
  const yanit = await fetch(url, { headers: { Authorization: `Bearer ${anahtar}` } });
  if (yanit.status === 429) {
    throw new Error(`Hız sınırı: ${yanit.headers.get('retry-after') ?? '?'} sn sonra dene`);
  }
  const govde = await yanit.json();
  if (!yanit.ok) throw new Error(`${govde.error?.code}: ${govde.error?.message}`);
  return govde;
}

const ayet = await al('/surahs/1/verses/1');
console.log(ayet.data.arapca, '—', ayet.data.okunus);

const kok = await al('/roots/Alh');
console.log('Alh:', kok.data.toplam_gecis, 'geçiş,', kok.data.ayet_sayisi, 'ayet');

const arama = await al('/search', { q: 'sabır' });
console.log('arama sonuçları:', arama.meta.toplam);
