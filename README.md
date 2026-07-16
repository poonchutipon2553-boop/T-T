# Library Management

เว็บ SPA จัดการรายการหนังสือในห้องสมุด สร้างด้วย React + Vite + React Router + Bootstrap 5

## วิธีรัน

```bash
npm install
npm run dev
```

จากนั้นเปิดเบราว์เซอร์ไปที่ลิงก์ที่ Vite แสดง (ปกติคือ http://localhost:5173)

## หน้าเว็บ

- `/` — หน้า Home ต้อนรับ พร้อมนาฬิกาแบบเรียลไทม์
- `/books` — หน้ารายการหนังสือ แสดงเป็น Card (ใช้ props + map จาก `src/data/books.js`) พร้อมตัวนับหนังสือที่สนใจ
- เส้นทางอื่น ๆ ที่ไม่ตรง — หน้า 404 Not Found

## โครงสร้างไฟล์

```
src/
├─ main.jsx
├─ App.jsx
├─ data/
│  └─ books.js
├─ components/
│  ├─ Clock.jsx
│  ├─ Counter.jsx
│  └─ BookCard.jsx
├─ pages/
│  ├─ Home.jsx
│  ├─ Books.jsx
│  └─ NotFound.jsx
├─ App.css
└─ index.css
```
