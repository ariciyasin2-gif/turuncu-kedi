# Turuncu Kedi

Türkçe eğitici videolarda adı söylenen nesneyi öne çıkaran küçük bir animasyon aracı. Örnekte ekmek, süt ve domates sırayla büyür. İkinci sahne kira, elektrik ve ulaşım giderlerini gösterir.

![İlk örnek sahne](preview.png)

## Çalıştırma

Node.js 22 veya daha yeni bir sürüm ve npm gerekir. Proje klasöründe çalıştırın.

~~~sh
npm ci
npm test
npm run demo
~~~

Örnek çıktı **dist/demo.mp4** dosyasıdır. Altı saniye, 1920 × 1080, 30 kare/sn. Varsayılan örnek sessizdir. Tek kare için `npm run preview` komutunu kullanın. Çıktılar her çalıştırmada aynı adla yenilenir.

Kendi sesinizi eklemek için `private` klasörünü oluşturun, kaydınızı oraya koyun ve şu komutu çalıştırın.

~~~sh
npm run demo -- --audio private/ses.wav
~~~

Video süresini sahneler belirler. Uzun sesin sonu kesilir. Kısa ses bittiğinde görüntü devam eder. Sesi ve görüntüyü eşleştirmek için zamanları elle girin.

## Planı düzenleme

`scenes.json` içindeki sahneler art arda oynatılır. `duration` saniye cinsinden sahne süresidir. `at` her sahnenin kendi başlangıcından itibaren saniye cinsinden vurgunun başlangıcıdır. Örneğin ikinci sahne 3. saniyede başlarsa 1.1 değeri videoda 4.1 saniyeye denk gelir.

~~~json
[
  {
    "title": "Alışveriş",
    "duration": 2,
    "items": [
      {"icon":"ekmek", "label":"Ekmek", "at":0.15},
      {"icon":"sut", "label":"Süt", "at":1.05}
    ]
  }
]
~~~

Bir sahneye soldan sağa 1–5 öğe yerleştirin. Zamanlar artan sırada ve sahne içinde olmalı. Kendi SVG çizimlerinizi `icons` klasörüne yerleştirin. Dosya adında küçük İngilizce harfler, rakam, alt çizgi ve kısa çizgi kullanın. JSON içinde uzantıyı atlayın.

## Kapsam

- `drawing.mjs` SVG çizim yardımcılarını ve renkleri tanımlar.
- `animation.mjs` zamanlamayı doğrular, vurgu eğrisini hesaplar ve kareleri oluşturur.
- `render.mjs` Sharp ve FFmpeg ile MP4 üretir.
- `animation.test.mjs` zamanlama ve girdi kontrollerini sınar.

Bu örnek Turuncu Kedi bölümünde kullanılan kart ve vurgu kodundan uyarlanmıştır. Tam bölüm, kanal maskotu, kişisel kayıtlar, müzikler ve konuşma çözümleme sistemi pakete dahil değildir. Bağımlılıklar npm ile indirilir. Windows x64 üzerinde test edilmiştir.

## Lisans

Henüz lisans seçilmedi. Üçüncü taraf bağımlılıkların kendi lisansları geçerlidir.
