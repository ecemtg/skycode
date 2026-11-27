// Hız sınırı (rate limit) denemesi: iletişim formu adresine art arda 12 istek gönderir.
// İlk 10 istek sunucuya ulaşır, 11. ve 12. istek 429 ile engellenir.
// İstekler bilerek boş gönderilir: sunucu bunları da sayar ama n8n'e iletmez (tablo kirlenmez).
//
// Kullanım:  npm run test:ratelimit                       (http://localhost:3000)
//            npm run test:ratelimit -- http://localhost:3001
//            npm run test:ratelimit -- https://canli-site-adresi
const base = (process.argv[2] || 'http://localhost:3000').replace(/\/+$/, '');
const url = base + '/api/contact';
console.log(`Hız sınırı denemesi → ${url}\n`);

for (let i = 1; i <= 12; i++) {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
    const n = String(i).padStart(2, ' ') + '. gönderim → ';
    if (res.status === 429) console.log(n + `429  Çok fazla istek, ${res.headers.get('retry-after')} saniye sonra tekrar dene`);
    else console.log(n + `${res.status}  sunucuya ulaştı (boş form olduğu için kontrolden geçmedi, n8n'e gitmedi)`);
  } catch (e) {
    console.log(`Siteye ulaşılamadı (${base}). Site çalışıyor mu?`);
    process.exit(1);
  }
}
