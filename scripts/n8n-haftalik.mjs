// n8n API sorgusu: "Bu hafta kaç danışmanlık talebi (sipariş) geldi?"
// Ders 12 yöntemi: GET /api/v1/executions · Header: X-N8N-API-KEY
//
// Çalıştırma:  npm run n8n:haftalik
// Gerekenler (.env.local, git'e girmez):
//   N8N_API_KEY=...            n8n → Settings → n8n API → Create API key
//   N8N_API_URL=http://localhost:5678   (boşsa bu kullanılır)

const API_URL = (process.env.N8N_API_URL || 'http://localhost:5678').replace(/\/$/, '');
const API_KEY = process.env.N8N_API_KEY;

// n8n'deki akışlar (id'ler n8n'den)
const AKISLAR = [
  { id: 'RcPhS7Adl01n4K6l', ad: 'Danışmanlık talebi (Form 1)' },
  { id: 'xNXSMGpchj0saNiY', ad: 'İletişim mesajı (Form 2)' },
];

if (!API_KEY) {
  console.error('N8N_API_KEY yok. n8n → Settings → n8n API → Create API key, sonra .env.local içine ekleyin.');
  process.exit(1);
}

// Bu haftanın başı: Pazartesi 00:00 (İstanbul, UTC+3)
function haftaBasi() {
  const simdi = new Date();
  const ist = new Date(simdi.getTime() + 3 * 3600_000); // İstanbul saatine kaydır
  const gun = (ist.getUTCDay() + 6) % 7; // Pazartesi = 0
  const basi = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() - gun) - 3 * 3600_000;
  return new Date(basi);
}

async function api(yol) {
  const url = `${API_URL}/api/v1${yol}`;
  const res = await fetch(url, { headers: { 'X-N8N-API-KEY': API_KEY, accept: 'application/json' } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} — GET /api/v1${yol}`);
  return res.json();
}

// Bir akışın bu haftaki başarılı çalışmalarını say (sayfa sayfa)
async function haftalikSay(workflowId, basi) {
  let adet = 0;
  let cursor;
  do {
    const q = new URLSearchParams({ workflowId, status: 'success', limit: '250' });
    if (cursor) q.set('cursor', cursor);
    const sayfa = await api(`/executions?${q}`);
    let eskiyeGeldi = false;
    for (const ex of sayfa.data) {
      if (new Date(ex.startedAt) >= basi) adet++;
      else eskiyeGeldi = true; // liste yeniden eskiye sıralı
    }
    cursor = eskiyeGeldi ? null : sayfa.nextCursor;
  } while (cursor);
  return adet;
}

const basi = haftaBasi();
const tarih = (d) => d.toLocaleDateString('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'long' });

console.log(`\nn8n API → ${API_URL}/api/v1/executions`);
console.log(`Bu hafta (${tarih(basi)} – ${tarih(new Date())}):\n`);
for (const a of AKISLAR) {
  const adet = await haftalikSay(a.id, basi);
  console.log(`  ${a.ad}: ${adet}`);
}
console.log('');
