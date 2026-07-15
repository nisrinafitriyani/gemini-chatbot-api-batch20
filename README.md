# Gemini English Learning Assistant API

Ini adalah proyek API Chatbot sederhana menggunakan **Node.js**, **Express**, dan model **Gemini 2.5 Flash** dari Google. Chatbot ini dirancang secara khusus untuk bertindak sebagai **asisten belajar bahasa Inggris** yang akan mengoreksi kata atau kalimat yang dikirimkan oleh pengguna.

> **ℹ️ Tentang Proyek Ini**  
> Proyek ini dibangun oleh Nisrina Fitriyani sebagai hasil implementasi pembelajaran dari program **Maju Bareng AI**, pada kelas **AI Productivity and AI API Integration for Developers** yang diselenggarakan oleh **Hacktiv8 Indonesia**.

## 🌟 Fitur
- Chatbot berbasis AI yang bertindak sebagai tutor/asisten bahasa Inggris.
- Menggunakan SDK terbaru `@google/genai`.
- API endpoint (`/api/chat`) yang siap menerima history percakapan.
- Mendukung penyajian file statis (HTML/CSS/JS frontend) dari folder `public`.

## 📋 Prasyarat
Sebelum menjalankan proyek ini, pastikan Anda telah menginstal:
- [Node.js](https://nodejs.org/)
- Akun Google / Google AI Studio untuk mendapatkan [Gemini API Key](https://aistudio.google.com/app/apikey).

## 🚀 Cara Instalasi

1. **Clone repositori ini** (jika belum) atau buka terminal di folder proyek.
2. **Instal dependensi** menggunakan npm:
   ```bash
   npm install
   ```
3. **Konfigurasi Environment Variables**:
   Buat file `.env` di root direktori proyek Anda dan tambahkan Gemini API Key Anda:
   ```env
   GEMINI_API_KEY=api_key_anda_disini
   ```

## 💻 Menjalankan Server

Jalankan server menggunakan perintah:
```bash
node index.js
```
Server akan berjalan di `http://localhost:3000`.

## 📡 API Endpoint

### `POST /api/chat`
Endpoint untuk mengirim pesan ke chatbot.

**Request Body (JSON):**
```json
{
  "conversation": [
    {
      "role": "user",
      "text": "I is a student"
    }
  ]
}
```

**Response (JSON):**
```json
{
  "result": "I am a student. (Penjelasan perbaikan...)"
}
```

## 📂 Struktur Proyek
- `index.js` - Main application & logic server Express.
- `public/` - Folder untuk menampung file frontend statis (HTML, CSS, JS).
- `.env` - File konfigurasi untuk environment variables (tidak disertakan dalam repositori, harus dibuat manual).
- `package.json` - Informasi dan dependensi proyek.

## 📄 Lisensi
ISC License
