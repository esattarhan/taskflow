# TaskFlow

Ekip içindeki görevleri takip etmek için yazdığım küçük bir REST API.

## Kurulum

Bilgisayarda Node.js (18 veya üstü) kurulu olmalı.

    git clone https://github.com/esattarhan/taskflow.git
    cd taskflow
    npm install
    npm start

Sunucu `http://localhost:3000` adresinde açılır. Geliştirme sırasında `npm run dev` kullanılabilir.

## Adresler

| Metot  | Adres      | Ne yapar          |
|--------|------------|-------------------|
| GET    | /tasks     | Tüm görevler      |
| GET    | /tasks/:id | Tek görev         |
| POST   | /tasks     | Yeni görev        |
| PUT    | /tasks/:id | Görev güncelleme  |
| DELETE | /tasks/:id | Görev silme       |

Gelen istekler konsola ve `logs.txt` dosyasına yazılır.
