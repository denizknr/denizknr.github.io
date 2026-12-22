# Tasarım sistemi — Deniz Kanar portföyü

Bu klasör sitenin tasarım kararlarının tek kaynağıdır.

- `tokens.css`: renk, tipografi, boşluk, yarıçap, gölge, hareket. Site bunu `style.css` ve `modules/qualityHub.css`ten sonra yükler (aynı özgüllük, son yükleyen kazanır).
- `../../pro.css`: bileşen katmanı (navigasyon, hero, bölüm başlıkları, kartlar, butonlar). `style.css` ve `modules/qualityHub.css`'ten sonra yüklenir; eski dosyalara dokunmadan üstüne yazar.
- `MASTER.md`: ui-ux-pro-max skill'inin ürettiği genel öneri (referans). Aşağıdaki kararlar, bu öneriden bilinçli olarak ayrılır.

## Kararlar

| Konu | Karar | Neden |
|---|---|---|
| Kimlik | Çelik mavisi birincil, kehribar yalnızca küçük vurgu | Üretim/kalite dünyasına uygun, ciddi; mevcut marka rengi korunur |
| Mod | Koyu varsayılan, açık tema desteklenir | Mevcut tema anahtarı çalışır, iki modda kontrast 4.5:1 hedeflenir |
| Yazı tipi | Plus Jakarta Sans (mevcut) | Zaten yüklü, okunaklı; yeni yazı tipi yüklemek yok |
| Navigasyon | Tek satır: 6 ana öğe + "Araçlar" menüsü | Önceki 10 öğe iki satıra bölünüyordu |
| Hero | Tek ana eylem (Kalite Yönetim Merkezi), bir ikincil, bir metin bağlantısı | Önceki 4 eşit ağırlıklı buton dikkat dağıtıyordu |
| Referans / yorum bölümü | Eklenmez | skill bunu önerdi; doğrulanabilir referans yok, uydurma yok |
| Hareket | 150–240 ms, `prefers-reduced-motion` saygılı | Profesyonel, sakin his |

## Kurallar

1. Yeni renk, boşluk ya da yarıçap eklemeden önce `tokens.css`'e token ekle; bileşende ham değer kullanma.
2. Kehribar (`--accent`) bir bölümde en fazla bir yerde kullanılır.
3. Her etkileşimli öğenin görünür odak halkası olur (`:focus-visible`).
4. Simge yerine emoji kullanma; ikonlar Font Awesome ile gelir.
5. Doğrulanamayan sayı, referans, "sıfır hata" gibi iddialar siteye yazılmaz.
