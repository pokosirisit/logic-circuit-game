# นักสำรวจวงจรตรรกะ (Logic Circuit Explorer)

เกมเว็บแอปพลิเคชันสำหรับส่งเสริมการเรียนรู้วิทยาการคำนวณ ระดับชั้นมัธยมศึกษาปีที่ 3
เรื่องตัวดำเนินการเชิงตรรกะ (AND, OR, NOT, NAND, XOR) และตารางค่าความจริง

ผู้เล่นจะสลับสวิตช์อินพุต A, B (และ C ในด่านหลัง ๆ) แล้วสังเกตว่าหลอดไฟเอาต์พุตติดหรือดับ
ตามสูตรตรรกะของวงจรในแต่ละด่าน ภารกิจคือค้นหาให้ครบทุกชุดค่าที่ทำให้หลอดไฟติด
เหมือนการสร้างตารางค่าความจริงด้วยตัวเอง มีทั้งหมด 5 ด่าน ความซับซ้อนเพิ่มขึ้นตามลำดับ

## โครงสร้างไฟล์

```
logic-circuit-game/
├── index.html   หน้าเว็บหลัก
├── style.css    การจัดรูปแบบ รองรับ light/dark mode
└── script.js    ตรรกะของเกมทั้งหมด
```

ไม่มี dependency หรือ build step ใด ๆ เป็น static site ล้วน ๆ
เปิดไฟล์ `index.html` ในเบราว์เซอร์ก็เล่นได้ทันที

## วิธี deploy บน GitHub Pages

1. สร้าง repository ใหม่บน GitHub (เช่นชื่อ `logic-circuit-game`)
2. อัปโหลดไฟล์ทั้ง 3 ไฟล์ (`index.html`, `style.css`, `script.js`) ไปที่ root ของ repository
   หรือใช้คำสั่ง:
   ```bash
   git init
   git add .
   git commit -m "เพิ่มเกมนักสำรวจวงจรตรรกะ"
   git branch -M main
   git remote add origin https://github.com/<username>/logic-circuit-game.git
   git push -u origin main
   ```
3. ไปที่ repository บน GitHub → Settings → Pages
4. ในหัวข้อ "Build and deployment" เลือก Source เป็น **Deploy from a branch**
5. เลือก branch เป็น `main` และโฟลเดอร์เป็น `/ (root)` แล้วกด Save
6. รอ 1-2 นาที เว็บไซต์จะพร้อมใช้งานที่
   `https://<username>.github.io/logic-circuit-game/`

## การปรับแต่ง

- เพิ่มหรือแก้ไขด่านได้ที่ตัวแปร `LEVELS` ในไฟล์ `script.js`
  แต่ละด่านกำหนด `inputs` (รายชื่อสวิตช์), `gateLabel` (ป้ายแสดงสูตร),
  `expr` (ฟังก์ชันคำนวณผลลัพธ์), และ `desc` (คำอธิบายด่าน)
- สีและธีมปรับได้ที่ตัวแปร CSS variables ในไฟล์ `style.css`
