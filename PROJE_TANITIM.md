# TaskFlow - Görevin başlığı

## Amaç
Bir yazılım ekibinde kimin hangi işle uğraştığı çoğu zaman mesajlar arasında kayboluyor. TaskFlow, görevlerin tek yerde tutulmasını sağlayan bir REST API.

## Senaryo
Ekip lideri yeni bir görev açar, bir çalışana atar ve önceliğini belirler. Çalışan işe başlayınca durumu "in-progress", bitirince "completed" yapar. Gereksiz görevler silinir.

## Özellikler
- Görev ekleme, listeleme, detay, güncelleme, silme
- Görevi çalışana atama (assignee)
- Öncelik: low, medium, high
- Durum: pending, in-progress, completed
- İsteklerin loglanması

## Veri modeli

| Alan        | Tip    | Açıklama                    |
|-------------|--------|-----------------------------|
| id          | sayı   | Otomatik verilir            |
| title       | metin  | Zorunlu                     |
| description | metin  | İsteğe bağlı                |
| assignee    | metin  | Görevi alan kişi            |
| priority    | metin  | Varsayılan medium           |
| status      | metin  | Varsayılan pending          |
| createdAt   | tarih  | Oluşturulma zamanı          |

## API tasarımı

| Metot  | Adres      | Başarılı | Hata     |
|--------|------------|----------|----------|
| GET    | /tasks     | 200      |          |
| GET    | /tasks/:id | 200      | 404      |
| POST   | /tasks     | 201      |       |
| PUT    | /tasks/:id | 200      | 404 |
| DELETE | /tasks/:id | 200      | 404      |

## Yapı
- server.js: uygulamanın başladığı yer
- routes: adresler
- controllers: işlemlerin yapıldığı fonksiyonlar
- middleware: logger
- data: JSON dosyası ve okuma/yazma kodu

Küçük bir proje olduğu için veritabanı yerine JSON dosyası kullanıldı.
