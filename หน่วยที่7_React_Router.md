# หน่วยที่ 7 การเชื่อมโยงหน้าเว็บด้วย React Router

> รายวิชา 21901-2013 การออกแบบและพัฒนาเว็บไซต์ | ปวช.1 กลุ่ม 1/2 | ผู้สอน นายชูชาติ แซ่เตียว | วิทยาลัยเทคนิคตราด

---

### สไลด์ 2: ข้อมูลรายวิชา

| รายการ | รายละเอียด |
|---|---|
| รายวิชา | การออกแบบและพัฒนาเว็บไซต์ รหัสวิชา 21901-2013 |
| หน่วยกิต | 3 (1-2-2) |
| ระดับชั้น / สาขา | ปวช.1 สาขาวิชาเทคโนโลยีสารสนเทศ |
| ระยะเวลาเรียน | 18 สัปดาห์ สัปดาห์ละ 3 ชั่วโมง รวม 54 ชั่วโมง |
| ผู้สอน / กลุ่มเรียน | นายชูชาติ แซ่เตียว \| ปวช.1 กลุ่ม 1/2 |
| หน่วยที่ 7 (สอนครั้งที่ 7) | ทฤษฎี 1 ชั่วโมง + ปฏิบัติ 2 ชั่วโมง |

### สไลด์ 3: หน่วยที่ 7: การเชื่อมโยงหน้าเว็บด้วย React Router

ติดตั้งและตั้งค่า

react-router-dom และการครอบแอปด้วย BrowserRouter

Route, Link และ Dynamic Routes

สร้างเส้นทาง เชื่อมหน้า และรับค่าจาก URL เช่น /post/:id

Layout และ Page Navigation

ใช้ Outlet สร้างโครงร่วม และ useNavigate เปลี่ยนหน้าด้วยโค้ด

### สไลด์ 4: หัวข้อการเรียนรู้

- แนวคิด Single Page Application และ Client-side Routing
- การติดตั้งและตั้งค่า react-router-dom
- การสร้าง Routes และ Route รวมถึงหน้า Not Found
- การเชื่อมหน้าด้วย Link และ NavLink
- Dynamic Routes (/post/:id) และ useParams
- Layout ด้วย Outlet และ Nested Routes
- Page Navigation ด้วย useNavigate

### สไลด์ 5: ผลลัพธ์การเรียนรู้ระดับหน่วยการเรียน

สร้างระบบนำทางและการสลับหน้าเว็บแบบ Single Page Application ด้วย React Router ได้ถูกต้องตามหลักการ ด้วยความละเอียดรอบคอบ รับผิดชอบ และทำงานเป็นทีม

เชื่อมโยงอาชีพ: นักพัฒนาเว็บส่วนหน้า (Front-end Developer)

### สไลด์ 6: สมรรถนะประจำหน่วย

3.1 ด้านความรู้

แสดงความรู้เกี่ยวกับการนำทางในเว็บแอปพลิเคชันแบบ SPA ด้วย React Router ตามหลักการ

3.2 ด้านทักษะ

สร้างระบบนำทาง Route, Dynamic Route และ Layout ในโปรเจกต์ React ได้อย่างถูกต้อง

### สไลด์ 7: วัตถุประสงค์เชิงพฤติกรรม

ด้านความรู้ (พุทธิพิสัย)

อธิบายหลักการและหน้าที่ของแต่ละองค์ประกอบ

ด้านทักษะ (ทักษะพิสัย)

ติดตั้ง สร้าง Route, Link, Layout ได้ถูกต้อง

ด้านเจตคติ (จิตพิสัย)

รอบคอบ รับผิดชอบ ตรงต่อเวลา ทำงานเป็นทีม

ด้านประยุกต์ใช้

สร้างเว็บ Blog หลายหน้าต่อยอดหน่วยที่ 13–14

### สไลด์ 8: ด้านความรู้ (พุทธิพิสัย)

- อธิบายหลักการ Client-side Routing ได้
- อธิบายหน้าที่ของ BrowserRouter, Routes, Route, Link และ Outlet ได้
- อธิบายความแตกต่างระหว่างแท็ก <a> กับ <Link> ได้

### สไลด์ 9: ด้านทักษะ (ทักษะพิสัย)

- ติดตั้งและตั้งค่า react-router-dom ได้ถูกต้อง
- สร้าง Route, Link และ Dynamic Route (/post/:id) พร้อมอ่านค่าด้วย useParams
- สร้าง Layout ด้วย Outlet และเปลี่ยนหน้าด้วย useNavigate ได้

### สไลด์ 10: ด้านเจตคติ (จิตพิสัย)

- ปฏิบัติงานด้วยความละเอียดรอบคอบ
- มีความรับผิดชอบและตรงต่อเวลา
- ทำงานเป็นทีม แลกเปลี่ยนความคิด และไม่คัดลอกผลงานผู้อื่น

### สไลด์ 11: ด้านประยุกต์ใช้

- ประยุกต์ใช้ React Router สร้างโครงสร้างเว็บ Blog หลายหน้า
- หน้า Home, Detail, Create, Login และ Not Found
- เป็นพื้นฐานสำหรับต่อยอดในหน่วยที่ 13–14

### สไลด์ 12: ลำดับการเรียนรู้ของหน่วยนี้

ขั้นนำ  
10 นาที

ขั้นสอน (ทฤษฎี)  
50 นาที

ขั้นปฏิบัติ  
100 นาที

ขั้นสรุปและประเมิน  
20 นาที

ทฤษฎี 1 ชั่วโมง + ปฏิบัติ 2 ชั่วโมง | ใบความรู้ที่ 7 → ใบงานที่ 6 → แบบทดสอบย่อย

### สไลด์ 13: คำถามนำ

เว็บ Blog มีหลายหน้า  
React สลับหน้าโดยไม่โหลดเว็บใหม่ได้อย่างไร?

## ส่วนที่ 1: SPA และ Client-side Routing

แนวคิดพื้นฐานก่อนใช้ React Router

### สไลด์ 15: เว็บแบบดั้งเดิม (Multi-page)

- คลิกลิงก์ทุกครั้ง เบราว์เซอร์ขอหน้า HTML ใหม่จากเซิร์ฟเวอร์
- โหลดหน้าใหม่ทั้งหน้า จึงเห็นการกะพริบ
- สถานะของหน้าเดิมหายไปทุกครั้งที่เปลี่ยนหน้า

ตัวอย่าง: คลิกจาก index.html ไป about.html = โหลดไฟล์ใหม่ทั้งไฟล์

### สไลด์ 16: Single Page Application (SPA)

- โหลดหน้า HTML เพียงหน้าเดียว
- JavaScript เปลี่ยนเฉพาะส่วนที่แสดงตาม URL
- สลับหน้าได้รวดเร็วและไม่กะพริบ
- React เป็นตัวอย่างของ SPA

### สไลด์ 17: เปรียบเทียบเว็บดั้งเดิม กับ SPA

| หัวข้อ | เว็บแบบดั้งเดิม | SPA (React) |
|---|---|---|
| การเปลี่ยนหน้า | ขอ HTML ใหม่จากเซิร์ฟเวอร์ | JavaScript สลับคอมโพเนนต์ |
| การโหลด | โหลดทั้งหน้า | โหลดเฉพาะส่วนที่เปลี่ยน |
| ประสบการณ์ใช้งาน | กะพริบ | ลื่นไหล |
| สถานะของแอป | หายเมื่อเปลี่ยนหน้า | คงอยู่ |

### สไลด์ 18: Client-side Routing ทำงานอย่างไร

ผู้ใช้คลิก Link

URL เปลี่ยน  
(ไม่โหลดใหม่)

Router เทียบ path กับ Route

แสดงคอมโพเนนต์  
ที่ตรงกัน

URL เปลี่ยนไป → JavaScript เลือกส่วนที่จะแสดง เรียกว่า Client-side Routing

### สไลด์ 19: React Router คืออะไร

- ไลบรารีสำหรับจัดการการสลับหน้าใน React
- ผูก URL (path) กับคอมโพเนนต์ที่จะแสดง
- เหมาะกับเว็บ Blog ที่มีหลายหน้า
- ติดตั้งด้วยแพ็กเกจ react-router-dom

### สไลด์ 20: โครงสร้างหน้าของเว็บ Blog

| หน้า | path | ชนิด |
|---|---|---|
| หน้าแรก | / | Static |
| รายละเอียดบทความ | /post/:id | Dynamic |
| เขียนบทความ | /create | Static |
| เข้าสู่ระบบ | /login | Static |
| ไม่พบหน้า | * | Static |

### สไลด์ 21: ทดสอบความเข้าใจ 1

React Router ใช้ทำหน้าที่ใดในโปรเจกต์ React

ก. เชื่อมต่อฐานข้อมูล MySQL

ข. จัดการการสลับหน้าเว็บโดยไม่โหลดเว็บใหม่ทั้งหน้า

ค. จัดสไตล์ให้ตอบสนองหน้าจอ

ง. เข้ารหัสรหัสผ่านผู้ใช้

> เฉลย: ข

## ส่วนที่ 2: ติดตั้งและตั้งค่า

react-router-dom และ BrowserRouter

### สไลด์ 23: ขั้นตอนเตรียมโปรเจกต์

สร้างโปรเจกต์  
Vite + React

npm install

npm install  
react-router-dom

npm run dev

ตรวจว่าหน้าเริ่มต้นของ Vite แสดงผลได้ก่อนเริ่มเขียน Route

### สไลด์ 24: คำสั่งติดตั้ง

**ไฟล์:** `Terminal`

เปิดเบราว์เซอร์ตามที่อยู่ที่แสดงใน Terminal

```
npm create vite@latest blog-router -- --template react
cd blog-router
npm install
npm install react-router-dom
npm run dev
```

### สไลด์ 25: ครอบแอปด้วย BrowserRouter (main.jsx)

**ไฟล์:** `src/main.jsx`

```
import { BrowserRouter } from "react-router-dom";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

### สไลด์ 26: BrowserRouter ทำหน้าที่อะไร

- ครอบแอปเพื่อเปิดใช้ระบบ Routing
- อ่านและจัดการ URL ของเบราว์เซอร์
- ทำให้ Routes, Link และ Hook ของ Router ใช้งานได้ทั้งแอป

### สไลด์ 27: ข้อควรระวัง

- คอมโพเนนต์ที่ใช้ Link, Routes หรือ Hook ของ Router ต้องอยู่ภายใน BrowserRouter
- ลืมครอบ BrowserRouter = เกิด error หรือหน้าจอว่าง
- path ของ Route ต้องตรงกับ URL ทั้งตัวพิมพ์เล็กใหญ่และเครื่องหมาย /
- ชื่อพารามิเตอร์ใน useParams ต้องตรงกับชื่อหลัง : ใน path

## ส่วนที่ 3: Routes และ Route

กำหนดว่า path ใดแสดงคอมโพเนนต์ใด

### สไลด์ 29: Routes และ Route

<Routes>

ตัวครอบกลุ่ม Route ทั้งหมด

<Route>

จับคู่ path กับ element ที่จะแสดง

path="*"

ดักทุก URL ที่ไม่ตรงกับ Route อื่น

### สไลด์ 30: การสร้าง Route

**ไฟล์:** `src/App.jsx`

```
import { Routes, Route } from "react-router-dom";

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/post/:id" element={<PostDetail />} />
  <Route path="/create" element={<Create />} />
  <Route path="/login" element={<Login />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```

### สไลด์ 31: หน้า Not Found ด้วย path="*"

- ใช้ดักทุก URL ที่ไม่ตรงกับ Route อื่น
- วางไว้เป็น Route สุดท้ายเพื่อความอ่านง่าย
- ควรมี Link กลับหน้าแรกให้ผู้ใช้

### สไลด์ 32: หน้า NotFound

**ไฟล์:** `src/pages/NotFound.jsx`

```
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div>
      <h1>ไม่พบหน้าที่ต้องการ</h1>
      <Link to="/">กลับหน้าแรก</Link>
    </div>
  );
}
```

### สไลด์ 33: ทดสอบความเข้าใจ 2

ต้องการแสดงหน้า NotFound เมื่อ URL ไม่ตรงกับ Route ใดเลย ควรกำหนด path เป็นข้อใด

ก. path="/"

ข. path="*"

ค. path="/home"

ง. path="/:id"

> เฉลย: ข

## ส่วนที่ 4: Link และ NavLink

เชื่อมหน้าโดยไม่โหลดเว็บใหม่

### สไลด์ 35: <a> เทียบกับ <Link>

| หัวข้อ | <a href> | <Link to> |
|---|---|---|
| การโหลด | โหลดหน้าใหม่ทั้งหน้า | ไม่โหลดใหม่ |
| สถานะของแอป | หายไป | คงอยู่ |
| การใช้ในแอป React | ไม่ควรใช้เชื่อมหน้าภายใน | ใช้แทน <a> |

### สไลด์ 36: การใช้ Link

**ไฟล์:** `src/pages/Home.jsx`

Link เปลี่ยน URL และให้ Router แสดงหน้าใหม่ โดยไม่ให้เบราว์เซอร์โหลดทั้งหน้า

```
import { Link } from "react-router-dom";

<Link to="/">หน้าแรก</Link>
```

### สไลด์ 37: NavLink และสถานะ active

- ทำงานเหมือน Link
- บอกได้ว่าลิงก์นั้นกำลังใช้งานอยู่ (active)
- เหมาะกับเมนูใน Navbar
- กำหนด className ด้วยฟังก์ชันที่รับ isActive

### สไลด์ 38: ตัวอย่าง NavLink

**ไฟล์:** `src/components/Navbar.jsx`

```
<NavLink
  to="/create"
  className={({ isActive }) =>
    isActive ? "font-bold text-blue-600" : "text-gray-600"
  }
>
  เขียนบทความ
</NavLink>

<Link to={`/post/${post.id}`}>{post.title}</Link>
```

บรรทัดสุดท้ายสร้างลิงก์ไปหน้ารายละเอียดของแต่ละบทความ

## ส่วนที่ 5: Dynamic Routes

/post/:id และ useParams

### สไลด์ 40: Dynamic Route คืออะไร

เครื่องหมาย :

นำหน้าชื่อส่วนของ path เช่น :id หมายถึงค่าที่เปลี่ยนได้

Route เดียว

แสดงบทความได้ทุกชิ้น เช่น /post/1 และ /post/25

useParams

Hook สำหรับอ่านค่าจาก URL

### สไลด์ 41: อ่านค่า id ด้วย useParams

**ไฟล์:** `src/pages/PostDetail.jsx`

```
import { useParams } from "react-router-dom";

function PostDetail() {
  const { id } = useParams();
  return <h1>บทความหมายเลข {id}</h1>;
}
```

ชื่อ id ต้องตรงกับชื่อหลัง : ใน path="/post/:id"

### สไลด์ 42: ค่าจาก useParams เป็นชนิดใด

| นิพจน์ | ผลลัพธ์ | ชนิด |
|---|---|---|
| id (จาก /post/15) | "15" | string |
| Number(id) | 15 | number |
| p.id === id | false | เทียบ number กับ string |
| p.id === Number(id) | true | ถูกต้อง |

### สไลด์ 43: หน้า PostDetail แบบสมบูรณ์

**ไฟล์:** `src/pages/PostDetail.jsx`

```
import { useParams, useNavigate } from "react-router-dom";
import { posts } from "../data/posts";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(id));
  if (!post) return <p>ไม่พบบทความ</p>;
  return (
    <div>
      <button onClick={() => navigate(-1)}>ย้อนกลับ</button>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}
```

### สไลด์ 44: ลำดับการทำงานของ Dynamic Route

คลิกชื่อบทความ

Link to=  
/post/2

Route /post/:id  
จับคู่สำเร็จ

useParams ได้ id="2"

แสดงบทความ

ถ้าไม่พบบทความ ให้แสดงข้อความ "ไม่พบบทความ"

### สไลด์ 45: ทดสอบความเข้าใจ 3

เมื่อเปิด /post/15 แล้วอ่านค่า id ด้วย useParams ค่าที่ได้มีชนิดข้อมูลใด

ก. number

ข. boolean

ค. array

ง. string

> เฉลย: ง

## ส่วนที่ 6: Layout และ Outlet

Navbar และ Footer ที่ใช้ร่วมกัน

### สไลด์ 47: ปัญหา: โค้ดซ้ำในทุกหน้า

- ทุกหน้ามี Navbar และ Footer เหมือนกัน
- ถ้าเขียนซ้ำทุกหน้า แก้ไขยากและผิดพลาดง่าย
- แก้ด้วย Layout หนึ่งตัว + <Outlet /> เป็นจุดแสดงหน้าลูก

### สไลด์ 48: สร้าง Layout ด้วย Outlet

**ไฟล์:** `src/components/Layout.jsx`

```
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
```

### สไลด์ 49: Nested Routes ใน App.jsx

**ไฟล์:** `src/App.jsx`

```
<Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<Home />} />
    <Route path="/post/:id" element={<PostDetail />} />
    <Route path="/create" element={<Create />} />
  </Route>
  <Route path="/login" element={<Login />} />
</Routes>
```

Route ที่ไม่มี path ใช้ Layout เป็น element แล้วซ้อน Route ของแต่ละหน้าไว้ภายใน

### สไลด์ 50: หน้าที่ใช้ Layout และไม่ใช้ Layout

ใช้ Layout

Home, PostDetail, Create วางไว้ภายใน Route ของ Layout

ไม่ใช้ Layout

Login วางไว้นอก Route ของ Layout จึงไม่มี Navbar/Footer

### สไลด์ 51: ภาพรวม Layout และ Outlet

<Navbar />  
คงที่ทุกหน้า

<Outlet />  ← หน้าลูกเปลี่ยนตาม URL  
Home / PostDetail / Create

<Footer />  
คงที่ทุกหน้า

## ส่วนที่ 7: Page Navigation

เปลี่ยนหน้าด้วยโค้ดด้วย useNavigate

### สไลด์ 53: useNavigate

**ไฟล์:** `src/pages/Create.jsx`

```
const navigate = useNavigate();

async function handleSubmit(e) {
  e.preventDefault();
  // ... บันทึกข้อมูล ...
  navigate("/"); // ไปหน้าแรก
}

navigate(-1); // ย้อนกลับหน้าก่อนหน้า
```

useNavigate คืนฟังก์ชัน navigate โดยใส่ path ปลายทาง หรือ -1 เพื่อย้อนกลับ

### สไลด์ 54: ทดสอบความเข้าใจ 4

ต้องการพาผู้ใช้ไปหน้าแรก (/) อัตโนมัติหลังบันทึกแบบฟอร์มสำเร็จ ควรใช้ Hook ใด

ก. useParams

ข. Outlet

ค. useNavigate

ง. BrowserRouter

> เฉลย: ค

## ส่วนที่ 8: ใบความรู้ที่ 7

การติดตั้ง Route, Link, Dynamic Routes และ Layout

### สไลด์ 56: ใบความรู้: ข้อมูลและผลลัพธ์

| หัวข้อ | รายละเอียด |
|---|---|
| รหัสวิชา / ชื่อวิชา | 21901-2013 การออกแบบและพัฒนาเว็บไซต์ (สอนครั้งที่ 7) |
| หน่วยการเรียนรู้ | การเชื่อมโยงหน้าเว็บด้วย React Router |
| ทฤษฎี / ปฏิบัติ | 1 ชั่วโมง / 2 ชั่วโมง |
| มาตรฐานอาชีพ | บูรณาการกลุ่มซอฟต์แวร์และการประยุกต์ (Front-end Developer) |
| สมรรถนะ 3.1 | แสดงความรู้เรื่องการนำทางแบบ SPA ด้วย React Router |
| สมรรถนะ 3.2 | สร้าง Route, Dynamic Route และ Layout ได้ถูกต้อง |

### สไลด์ 57: ใบความรู้: สรุปองค์ประกอบสำคัญ

| ชื่อ | หน้าที่ |
|---|---|
| BrowserRouter | ครอบแอปเพื่อเปิดใช้ Routing โดยอ่านและจัดการ URL |
| Routes / Route | กำหนดว่า path ใดแสดงคอมโพเนนต์ใด (path และ element) |
| Link / NavLink | สลับหน้าโดยไม่โหลดใหม่ NavLink บอกสถานะ active ได้ |
| useParams | อ่านพารามิเตอร์จาก URL เช่น id ใน /post/:id |
| Outlet | ตำแหน่งแสดงหน้าลูกภายใน Layout ที่ใช้ร่วมกัน |
| useNavigate | เปลี่ยนหน้าด้วยโค้ด เช่น หลังบันทึกฟอร์ม |

### สไลด์ 58: ใบความรู้: ข้อควรระวัง

- คอมโพเนนต์ที่ใช้ Link, Routes หรือ Hook ของ Router ต้องอยู่ภายใน BrowserRouter
- path ของ Route ต้องตรงกับ URL ทั้งตัวพิมพ์เล็กใหญ่และเครื่องหมาย /
- ชื่อพารามิเตอร์ใน useParams ต้องตรงกับชื่อหลัง : ใน path
- ค่าจาก useParams เป็น string เสมอ ใช้ Number(id) เมื่อต้องเทียบกับตัวเลข

### สไลด์ 59: ใบความรู้: แบบทดสอบ 10 ข้อ

- ตอนที่ 2 เลือกตอบ 4 ตัวเลือก ข้อละ 0.1 คะแนน รวม 1 คะแนน
- เลือกคำตอบที่ถูกต้องที่สุดเพียงข้อเดียว
- ข้อ 1–10 ในสไลด์ถัดไป เฉลยอยู่ท้ายส่วนนี้

### สไลด์ 60: แบบทดสอบ ข้อ 1–2

1. React Router ใช้ทำหน้าที่ใดในโปรเจกต์ React  
ก. เชื่อมต่อฐานข้อมูล MySQL   ข. จัดการการสลับหน้าเว็บโดยไม่โหลดเว็บใหม่ทั้งหน้า  
ค. จัดสไตล์ให้ตอบสนองหน้าจอ   ง. เข้ารหัสรหัสผ่านผู้ใช้  
2. คำสั่งใดใช้ติดตั้งไลบรารี React Router  
ก. npm run react-router-dom   ข. npm create react-router-dom  
ค. npm install   
react-router-dom   ง. npm add router-react

### สไลด์ 61: แบบทดสอบ ข้อ 3–4

3. ต้องนำคอมโพเนนต์ใดมาครอบ <App /> ใน main.jsx เพื่อเปิดใช้ Routing  
ก. BrowserRouter   ข. Outlet   ค. NavLink   ง. useParams  
4. ข้อใดเชื่อมไปอีกหน้าโดยไม่ทำให้เว็บโหลดใหม่ทั้งหน้า  
ก. <a href="/create">   ข. <form action="/create">  
ค. <  
Route path="/create">   ง. <Link to="/create">

### สไลด์ 62: แบบทดสอบ ข้อ 5–6

5. แสดงหน้า NotFound เมื่อ URL ไม่ตรงกับ Route ใดเลย ควรกำหนด path เป็นข้อใด  
ก. path="/"   ข. path="*"   ค. path="/home"   ง. path="/:id"  
6. ใน Route path="/post/:id" ส่วน :id หมายถึงอะไร  
ก. ชื่อไฟล์ของหน้าเว็บ   ข. คำสั่งของ React Router  
ค. พารามิเตอร์ที่เปลี่ยนค่าได้ตามบทความที่เลือก (Dynamic Segment)   ง. ข้อความอธิบายโค้ด

### สไลด์ 63: แบบทดสอบ ข้อ 7–8

7. ใน PostDetail ควรใช้ Hook ใดอ่านค่า id จาก URL /post/15  
ก. useParams   ข. useState   ค. useNavigate   ง. useEffect  
8. เปิด /post/15 แล้วอ่านค่า id ด้วย useParams ค่าที่ได้มีชนิดข้อมูลใด  
ก. number   ข. boolean   ค. array   ง. string

### สไลด์ 64: แบบทดสอบ ข้อ 9–10

9. Outlet ใน Layout (ที่มี Navbar และ Footer) ทำหน้าที่อะไร  
ก. อ่านค่าพารามิเตอร์จาก URL   ข. เป็นตำแหน่งแสดงหน้าลูก (Child Route) ภายใน Layout  
ค. สั่งเปลี่ยนหน้าด้วยโค้ด   ง. ติดตั้งแพ็กเกจ   
react-router-dom  
10. ต้องการพาผู้ใช้ไปหน้าแรก (/) หลังบันทึกแบบฟอร์มสำเร็จ ควรใช้ Hook ใด  
ก. useParams   ข. Outlet   ค. useNavigate   ง. BrowserRouter

### สไลด์ 65: เฉลยแบบทดสอบ

| ข้อ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| เฉลย | ข | ค | ก | ง | ข | ค | ก | ง | ข | ค |

## ส่วนที่ 9: ใบงานที่ 6

การจัดทำระบบนำทางเว็บไซต์ Blog ด้วย React Router

### สไลด์ 67: ใบงาน: ผลลัพธ์และจุดประสงค์

- สร้างระบบนำทางเว็บ Blog หลายหน้า (Home, PostDetail, Create, Login) ที่สลับหน้าโดยไม่โหลดใหม่
- มี Layout ที่ใช้ Navbar และ Footer ร่วมกัน
- 4.1 ติดตั้งและตั้งค่า react-router-dom พร้อมกำหนด Route
- 4.2 สร้างลิงก์นำทางและ Dynamic Route พร้อมอ่านค่าด้วย useParams
- 4.3 สร้าง Layout ด้วย Outlet และเปลี่ยนหน้าด้วย useNavigate

### สไลด์ 68: ใบงาน: เครื่องมือ และข้อควรระวัง

- เครื่องที่ติดตั้ง Node.js และ VS Code | โปรเจกต์ Vite + react-router-dom | Chrome หรือ Edge
- ชื่อคอมโพเนนต์ขึ้นต้นด้วยตัวพิมพ์ใหญ่ และ import ให้ครบ
- ห้ามใช้ <a href> เชื่อมหน้าภายในแอป ใช้ Link หรือ NavLink
- ตรวจ path ให้ตรงกันระหว่าง Route และ Link
- useParams ได้ String ต้องแปลงด้วย Number() ก่อนเทียบ
- บันทึกไฟล์ก่อนทดสอบ และอ่าน Error ใน Terminal กับ Console

### สไลด์ 69: ใบงาน: 11 ขั้นตอน เรียงตามลำดับการทำงาน

| ขั้น | งาน | ไฟล์ที่เกี่ยวข้อง |
|---|---|---|
| 1 | เตรียมโปรเจกต์ + ติดตั้ง | Terminal |
| 2 | สร้างโฟลเดอร์และไฟล์ | src/pages, components, data |
| 3 | ครอบ BrowserRouter | src/main.jsx |
| 4 | สร้างข้อมูลบทความจำลอง | src/data/posts.js |
| 5 | หน้า Home + Link | src/pages/Home.jsx |
| 6 | หน้า PostDetail (Dynamic Route) | src/pages/PostDetail.jsx |
| 7 | หน้า Create / Login / NotFound | src/pages/Create.jsx, Login.jsx, NotFound.jsx |
| 8 | Navbar ด้วย NavLink | src/components/Navbar.jsx, src/index.css |
| 9 | Layout ด้วย Outlet + Footer | src/components/Layout.jsx, Footer.jsx |
| 10 | กำหนด Routes | src/App.jsx |
| 11 | ทดสอบและบันทึกผล | เบราว์เซอร์ |

### สไลด์ 70: ขั้นที่ 1: เตรียมโปรเจกต์และติดตั้ง

**ไฟล์:** `Terminal`

เปิดเบราว์เซอร์ตามที่อยู่ใน Terminal แล้วตรวจว่าหน้าเริ่มต้นแสดงผลได้

```
npm create vite@latest blog-router -- --template react
cd blog-router
npm install
npm install react-router-dom
npm run dev
```

### สไลด์ 71: ขั้นที่ 2: สร้างโฟลเดอร์และไฟล์ใน src

**ไฟล์:** `โครงสร้างโฟลเดอร์ src/`

```
src/
  pages/
    Home.jsx  PostDetail.jsx  Create.jsx  Login.jsx  NotFound.jsx
  components/
    Navbar.jsx  Footer.jsx  Layout.jsx
  data/
    posts.js
```

สร้างโฟลเดอร์ pages, components, data แล้วสร้างไฟล์ตามนี้ (ยังเว้นว่างไว้ก่อน)

### สไลด์ 72: ขั้นที่ 3: ครอบแอปด้วย BrowserRouter

**ไฟล์:** `src/main.jsx`

```
import { BrowserRouter } from "react-router-dom";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

### สไลด์ 73: ขั้นที่ 4: ข้อมูลบทความจำลอง

**ไฟล์:** `src/data/posts.js`

เติม content เป็นเนื้อหาสั้น ๆ ของนักเรียนเอง

```
export const posts = [
  { id: 1, title: "เริ่มต้นกับ React", content: "..." },
  { id: 2, title: "ใช้งาน Tailwind CSS", content: "..." },
  { id: 3, title: "รู้จัก React Router", content: "..." },
];
```

### สไลด์ 74: ขั้นที่ 5: หน้า Home พร้อมลิงก์ไปรายละเอียด

**ไฟล์:** `src/pages/Home.jsx`

```
import { Link } from "react-router-dom";
import { posts } from "../data/posts";

export default function Home() {
  return (
    <div>
      <h1>บทความทั้งหมด</h1>
      {posts.map((post) => (
        <div key={post.id}>
          <Link to={`/post/${post.id}`}>{post.title}</Link>
        </div>
      ))}
    </div>
  );
}
```

### สไลด์ 75: ขั้นที่ 6: หน้า PostDetail (Dynamic Route)

**ไฟล์:** `src/pages/PostDetail.jsx`

```
import { useParams, useNavigate } from "react-router-dom";
import { posts } from "../data/posts";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(id));
  if (!post) return <p>ไม่พบบทความ</p>;
  return (
    <div>
      <button onClick={() => navigate(-1)}>ย้อนกลับ</button>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}
```

### สไลด์ 76: ขั้นที่ 7.1: หน้า Create (useNavigate)

**ไฟล์:** `src/pages/Create.jsx`

```
import { useNavigate } from "react-router-dom";

export default function Create() {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("บันทึกบทความแล้ว (จำลอง)");
    navigate("/");
  };
  return (
    <form onSubmit={handleSubmit}>
      <h1>เขียนบทความ</h1>
      <input placeholder="หัวข้อบทความ" />
      <button type="submit">บันทึก</button>
    </form>
  );
}
```

### สไลด์ 77: ขั้นที่ 7.2: หน้า Login

**ไฟล์:** `src/pages/Login.jsx`

```
export default function Login() {
  return (
    <form>
      <h1>เข้าสู่ระบบ</h1>
      <input type="email" placeholder="อีเมล" />
      <input type="password" placeholder="รหัสผ่าน" />
      <button type="submit">เข้าสู่ระบบ</button>
    </form>
  );
}
```

ฟอร์มง่าย ๆ มีช่องอีเมลและรหัสผ่าน

### สไลด์ 78: ขั้นที่ 7.3: หน้า NotFound

**ไฟล์:** `src/pages/NotFound.jsx`

```
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div>
      <h1>ไม่พบหน้าที่ต้องการ</h1>
      <Link to="/">กลับหน้าแรก</Link>
    </div>
  );
}
```

### สไลด์ 79: ขั้นที่ 8.1: Navbar ด้วย NavLink

**ไฟล์:** `src/components/Navbar.jsx`

```
import { NavLink } from "react-router-dom";
const linkClass = ({ isActive }) => (isActive ? "active" : "");

export default function Navbar() {
  return (
    <nav>
      <NavLink to="/" className={linkClass}>หน้าแรก</NavLink>
      <NavLink to="/create" className={linkClass}>เขียนบทความ</NavLink>
      <NavLink to="/login" className={linkClass}>เข้าสู่ระบบ</NavLink>
    </nav>
  );
}
```

### สไลด์ 80: ขั้นที่ 8.2: สไตล์สถานะ active

**ไฟล์:** `src/index.css`

เพิ่มต่อท้ายไฟล์ index.css เพื่อให้เห็นเมนูที่เปิดอยู่ชัดเจน

```
.active {
  font-weight: bold;
  color: #2563eb;
}
```

### สไลด์ 81: ขั้นที่ 9.1: Footer

**ไฟล์:** `src/components/Footer.jsx`

แสดงชื่อ-นามสกุลและชื่อวิทยาลัยของผู้เรียน

```
export default function Footer() {
  return <footer>ชื่อ-นามสกุล | วิทยาลัยเทคนิคตราด</footer>;
}
```

### สไลด์ 82: ขั้นที่ 9.2: Layout ด้วย Outlet

**ไฟล์:** `src/components/Layout.jsx`

```
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
```

### สไลด์ 83: ขั้นที่ 10: กำหนด Routes ทั้งหมด

**ไฟล์:** `src/App.jsx`

```
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import Create from "./pages/Create";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/create" element={<Create />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
```

### สไลด์ 84: ขั้นที่ 11: ทดสอบและบันทึกผล

- คลิกเมนูทุกรายการและชื่อบทความ ตรวจว่าสลับหน้าโดยไม่โหลดใหม่ และเมนูที่เปิดอยู่เป็น active
- พิมพ์ /post/99 และ /abc ตรวจว่าแสดง "ไม่พบบทความ" และหน้า Not Found
- กด "ย้อนกลับ" ในหน้ารายละเอียด และ "บันทึก" ในหน้าเขียนบทความ ตรวจว่ากลับหน้าที่ถูกต้อง
- บันทึกภาพหน้าจออย่างน้อย 4 ภาพ (หน้าแรก รายละเอียด เขียนบทความ Not Found) ส่งครูตามกำหนด

### สไลด์ 85: ใบงาน: สรุปและวิจารณ์ผล

- 1) การใช้ Link แทนแท็ก <a href> ให้ผลต่างกันอย่างไร
- 2) Layout และ Outlet ช่วยลดการเขียนโค้ดซ้ำได้อย่างไร
- 3) ปัญหาที่พบระหว่างปฏิบัติงานและวิธีแก้ไข

ตอบด้วยภาษาของตนเอง

### สไลด์ 86: ใบงาน: การประเมินผล (เต็ม 5 ผ่าน 2.5)

| ที่ | รายการประเมิน (ข้อละ 1 คะแนน) |
|---|---|
| 1 | ติดตั้ง react-router-dom และครอบ BrowserRouter ถูกต้อง รันได้ไม่มี Error |
| 2 | สร้าง Route ครบ 4 หน้า และหน้า Not Found (path="*") ทำงานถูกต้อง |
| 3 | Navbar ใช้ Link/NavLink สลับหน้าโดยไม่โหลดใหม่ และมีสถานะ active |
| 4 | Dynamic Route /post/:id แสดงบทความตามรหัส และแสดงข้อความเมื่อไม่พบ |
| 5 | ใช้ Layout ด้วย Outlet และ useNavigate ถูกต้อง ส่งตรงเวลาและเรียบร้อย |

## ส่วนที่ 10: ใบกิจกรรมที่ 7

Route Map & Bug Hunt

### สไลด์ 88: ใบกิจกรรม: ผลลัพธ์และวิธีทำ

- ออกแบบ Route Map ของเว็บ Blog และตรวจแก้ข้อผิดพลาดของ React Router
- ทำเป็นกลุ่ม 2–3 คน ใช้เวลา 45 นาที
- ตอนที่ 1 ออกแบบ Route Map (10 นาที)
- ตอนที่ 2 สร้างโครงสร้างเว็บตาม Route Map (15 นาที)
- ตอนที่ 3 Bug Hunt ตรวจจับข้อผิดพลาด (15 นาที)
- ตอนที่ 4 สรุปผลกิจกรรม (5 นาที)

### สไลด์ 89: ตอนที่ 1: Route Map (แบบฝึก)

| ที่ | ชื่อหน้า | path | ชนิด | ใช้ Layout |
|---|---|---|---|---|
| 1 | หน้าแรก (รายการบทความ) | / | Static | ใช่ |
| 2 | หน้ารายละเอียดบทความ |  |  |  |
| 3 | หน้าเขียนบทความ |  |  |  |
| 4 | หน้าเข้าสู่ระบบ |  |  |  |
| 5 | หน้าไม่พบ (Not Found) |  |  |  |

### สไลด์ 90: ตอนที่ 2: สร้างโครงสร้างเว็บตาม Route Map

- 1) ตรวจว่าติดตั้ง react-router-dom และครอบ <BrowserRouter> ใน main.jsx
- 2) สร้าง Layout ที่มี Navbar (Link/NavLink) และ <Outlet />
- 3) กำหนด <Routes> และ <Route> ตาม Route Map รวมถึง path="*"
- 4) สร้าง PostDetail อ่านค่า id ด้วย useParams แล้วแสดงผล
- 5) ทดสอบจากหน้าแรกไป /post/1 และพิมพ์ URL ที่ไม่มีอยู่เพื่อตรวจ Not Found

### สไลด์ 91: ตอนที่ 3: Bug Hunt (มีข้อผิดพลาด 5 จุด)

**ไฟล์:** `main.jsx / App.jsx / PostDetail.jsx`

```
// main.jsx
ReactDOM.createRoot(document.getElementById("root")).render(
  <App />
);
// App.jsx
function Layout() {
  return (<><nav><a href="/">หน้าแรก</a></nav><main></main></>);
}
<Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<Home />} />
    <Route path="/post/id" element={<PostDetail />} />
  </Route>
</Routes>
// PostDetail.jsx
const { postId } = useParams();
```

ช่วยกันหาจุดผิด วิเคราะห์สาเหตุ และเขียนวิธีแก้ไขลงตาราง (ข้อ / จุดที่ผิด / สาเหตุ / วิธีแก้)

### สไลด์ 92: ตอนที่ 4: สรุปและอภิปราย

- 1) เหตุใดต้องใช้ <Link> แทนแท็ก <a> ในเว็บที่ใช้ React Router
- 2) หาก Layout ไม่มี <Outlet /> จะเกิดผลอย่างไร
- 3) ค่า id จาก useParams มีชนิดข้อมูลใด และควรระวังอะไรเมื่อเทียบกับตัวเลข
- 4) สิ่งที่กลุ่มได้เรียนรู้จากกิจกรรมนี้

แต่ละกลุ่มส่งตัวแทนนำเสนอ Route Map และข้อผิดพลาดที่พบ

### สไลด์ 93: ใบกิจกรรม: การประเมินผล (เต็ม 10 ผ่าน 5)

| รายการประเมิน | คะแนนเต็ม |
|---|---|
| 1) Route Map ถูกต้อง ครบ 5 หน้า (path ชนิด และ Layout) | 3 |
| 2) สร้างโครงสร้างเว็บด้วย React Router ทำงานได้ | 3 |
| 3) Bug Hunt พบและแก้ไขถูกต้อง (ข้อละ 0.6 คะแนน) | 3 |
| 4) การทำงานเป็นทีม ความรับผิดชอบ และส่งตรงเวลา | 1 |

### สไลด์ 94: เฉลยตอนที่ 1: Route Map

| ที่ | ชื่อหน้า | path | ชนิด | ใช้ Layout |
|---|---|---|---|---|
| 1 | หน้าแรก | / | Static | ใช่ |
| 2 | รายละเอียดบทความ | /post/:id | Dynamic | ใช่ |
| 3 | เขียนบทความ | /create | Static | ใช่ |
| 4 | เข้าสู่ระบบ | /login | Static | ไม่ใช่ (นอก Route ของ Layout) |
| 5 | ไม่พบหน้า | * | Static | ใช่หรือไม่ใช่ก็ได้ |

### สไลด์ 95: เฉลยตอนที่ 3: Bug Hunt

| ข้อ | จุดที่ผิด | สาเหตุ | วิธีแก้ |
|---|---|---|---|
| 1 | main.jsx: ไม่มี BrowserRouter | Routes/Hook ต้องอยู่ภายใน Router | ครอบ <App /> ด้วย <BrowserRouter> |
| 2 | Layout: <a href="/"> | ทำให้โหลดหน้าใหม่ทั้งหน้า | เปลี่ยนเป็น <Link to="/"> |
| 3 | Layout: <main></main> ว่าง | ไม่มี Outlet หน้าจอจึงว่าง | ใส่ <Outlet /> ใน <main> |
| 4 | path="/post/id" | ขาด : จึงเป็นข้อความตายตัว | แก้เป็น path="/post/:id" |
| 5 | const { postId } = useParams() | ชื่อไม่ตรง :id ได้ undefined | แก้เป็น const { id } |

## ส่วนที่ 11: ใบมอบหมายงานที่ 7

Mini Blog Navigation

### สไลด์ 97: ใบมอบหมายงาน: ผลงานและจุดประสงค์

- โปรเจกต์ React (Vite) ชื่อ "Mini Blog" ระบบนำทางด้วย React Router ครบ 6 หน้า พร้อม README.md และภาพหน้าจอ
- ต่อยอดจากใบงานที่ 6 หรือสร้างโปรเจกต์ใหม่ก็ได้
- 4.1 อธิบายโครงสร้าง Route ในไฟล์ README ได้
- 4.2 สร้าง Route, Link/NavLink, Dynamic Route (/post/:id และ /category/:name), Layout, useNavigate
- 4.3 ส่งตรงเวลา ซื่อสัตย์ ไม่คัดลอกผลงานผู้อื่น

### สไลด์ 98: ใบมอบหมายงาน: 6 หน้าที่ต้องทำ

| ที่ | หน้า | path | สิ่งที่ต้องทำ |
|---|---|---|---|
| 1 | หน้าแรก | / | แสดงบทความจาก posts.js ด้วย map() มี Link ไปรายละเอียด |
| 2 | รายละเอียด | /post/:id | useParams + Number ค้นหาบทความ ไม่พบแสดง "ไม่พบบทความ" มีปุ่ม navigate(-1) |
| 3 | หมวดหมู่ | /category/:name | useParams แล้ว filter() บทความในหมวด พร้อมแสดงชื่อหมวด |
| 4 | เกี่ยวกับ | /about | ข้อมูลเว็บและผู้จัดทำ (ชื่อ-สกุล ชั้น กลุ่ม) |
| 5 | เข้าสู่ระบบ | /login | ฟอร์มอีเมล/รหัสผ่าน กดแล้ว navigate("/") ใช้ AuthLayout ไม่มี Navbar |
| 6 | ไม่พบหน้า | * | หน้า Not Found พร้อม Link กลับหน้าแรก |

### สไลด์ 99: ข้อกำหนดเพิ่มเติม

- มี Layout 2 แบบ: MainLayout (Navbar + Outlet + Footer) ใช้กับหน้า 1–4 และ 6 | AuthLayout (ไม่มี Navbar) ใช้กับ Login
- Navbar ใช้ NavLink แสดงสถานะ active ชัดเจน (แนะนำจัดสไตล์ด้วย Tailwind CSS)
- ห้ามใช้ <a href> สำหรับลิงก์ภายในเว็บ ใช้ Link หรือ NavLink เท่านั้น

### สไลด์ 100: ตัวอย่างข้อมูล posts.js

**ไฟล์:** `src/data/posts.js`

เพิ่มบทความได้ไม่เกิน 6 รายการ (ยังไม่ต้องเชื่อมฐานข้อมูล)

```
export const posts = [
  { id: 1, title: "เริ่มต้นกับ React", category: "React", content: "..." },
  { id: 2, title: "รู้จัก Tailwind CSS", category: "CSS", content: "..." },
  { id: 3, title: "สร้าง API ด้วย Express", category: "Backend", content: "..." },
];
```

### สไลด์ 101: โครงสร้างโฟลเดอร์ที่แนะนำ

**ไฟล์:** `โครงสร้างโฟลเดอร์ src/`

```
src/
  components/  Navbar.jsx  Footer.jsx
  layouts/     MainLayout.jsx  AuthLayout.jsx
  pages/       Home.jsx  PostDetail.jsx  Category.jsx
               About.jsx  Login.jsx  NotFound.jsx
  data/        posts.js
  App.jsx  main.jsx
```

### สไลด์ 102: แนวทางปฏิบัติงานและการส่งงาน

- 1) ทบทวนใบความรู้ที่ 7 และใบงานที่ 6 | 2) ติดตั้ง react-router-dom
- 3) สร้าง posts.js และโครงสร้างโฟลเดอร์ | 4) สร้าง MainLayout, AuthLayout, Navbar, Footer
- 5) สร้างหน้าทั้ง 6 และกำหนด Routes | 6) ทดสอบทุก path รวมถึง URL ที่ไม่มี
- 7) เขียน README.md สรุปตาราง Route และปัญหาที่พบ | 8) บีบอัด .zip ส่งตามกำหนด

ส่งก่อนคาบสอนครั้งที่ 8 | ไฟล์ "รหัสนักเรียน_ชื่อ_unit7.zip" (ไม่รวม node_modules) + ภาพหน้าจอ 3 ภาพ

### สไลด์ 103: รายการตรวจก่อนส่ง

- เปิดได้ทั้ง 6 path และสลับหน้าโดยไม่โหลดเว็บใหม่
- Navbar แสดงสถานะ active
- Layout ทั้ง 2 แบบทำงานถูกต้อง
- /post/1 และ /category/React แสดงข้อมูลถูกต้อง
- มี README.md และภาพหน้าจอ

หน้าจอว่าง? ตรวจ BrowserRouter ครอบ <App /> และ <Outlet /> ใน Layout

### สไลด์ 104: ใบมอบหมายงาน: การประเมินผล (เต็ม 10 ผ่าน 5)

| ที่ | รายการประเมิน | คะแนน |
|---|---|---|
| 1 | ติดตั้ง react-router-dom ถูกต้อง Route ครบ 6 หน้าและทำงานได้ | 2 |
| 2 | Navbar ใช้ Link/NavLink ไม่โหลดใหม่ และแสดง active | 2 |
| 3 | Dynamic Routes (/post/:id, /category/:name) ใช้ useParams ถูกต้อง | 2 |
| 4 | Layout 2 แบบ (MainLayout, AuthLayout) ใช้ Outlet ถูกต้อง | 2 |
| 5 | ใช้ useNavigate และหน้า Not Found ได้ถูกต้อง | 1 |
| 6 | README อธิบาย Route ครบ โครงสร้างเป็นระเบียบ ส่งตรงเวลา | 1 |

## ส่วนที่ 12: สรุปหน่วยที่ 7

สิ่งที่ควรจำและหน่วยถัดไป

### สไลด์ 106: สิ่งที่ควรจำ

- SPA สลับหน้าด้วย JavaScript ไม่โหลดเว็บใหม่
- ครอบแอปด้วย BrowserRouter ก่อนเสมอ
- ใช้ Link/NavLink แทน <a>
- Dynamic Route ใช้ :id และอ่านด้วย useParams (ได้ string)
- Layout ใช้ Outlet | เปลี่ยนหน้าด้วย useNavigate

### สไลด์ 107: ขอบคุณครับ

ขอบคุณครับ

หน่วยถัดไป: หน่วยที่ 8 ฐานข้อมูล MySQL

ถาม-ตอบ

