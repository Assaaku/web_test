# F.ITM301 – Lab 3: Frontend болон backend холболт (team1)

Энэ дэд төсөл нь "Бие даалт 3"-ын Team1 хувилбар бөгөөд React + Vite дээр бичигдсэн. Нэг зөвшөөрлийн токен дээр тулгуурлан LMS backend API (`todu.mn/bs/lms/v1`) руу бодит HTTP хүсэлтүүд илгээдэг.

## Ашиглах заавар
1. Хамааралтай багцуудыг суулгах:
   ```bash
   npm install
   ```
2. Хөгжүүлэлтийн сервер асаах:
   ```bash
   npm run dev
   ```
3. Билд хийх:
   ```bash
   npm run build
   ```

## API тохиргоо
- `src/team1/config/api.js` файл дахь `API_BASE_URL` утгыг `.env`-ээр өөрчлөх боломжтой. `VITE_API_BASE_URL` (эсвэл хуучин `VITE_TEAM1_API_BASE_URL`) хувьсагч оноогоогүй бол анхдагчаар `https://todu.mn/bs/lms/v1` ашиглана.
- Токенүүдийг Team1-д зориулсан `team1_access_token` түлхүүрээр `localStorage`-т хадгална.

## Нэвтрэх эрхүүд
Бүх жишээ хэрэглэгчдийн нууц үг `123`:
- `admin@must.edu.mn` – системийн админ
- `user@must.edu.mn` – энгийн хэрэглэгч
- `schooladmin@must.edu.mn` – сургуулийн админ
- `schoolteacher@must.edu.mn` – багш
- `schoolstudent@must.edu.mn` – оюутан

## Role-based хэрэглээ
- **Админ:** хэрэглэгчдийн жагсаалт, бүх сургуулийн хуудас, курс үүсгэх/засах маршрут нээлттэй.
- **Сургуулийн админ/багш:** сургуулиуд болон курсуудыг үзэх, шинэ курс үүсгэх.
- **Оюутан, хэрэглэгч:** зөвхөн үзэх эрхтэй навигаци (самбар, курс, ангилал).

## Гол урсгал
- Нэвтрэх урсгал `src/team1/pages/auth/Login.jsx`-аас эхэлж, `AuthContext` (`src/team1/context/AuthContext.jsx`) токеныг хадгална.
- Backend хүсэлтүүдийг `src/team1/api/` доторх сервисүүдээс илгээж, `ProtectedRoute` (`src/team1/components/auth/ProtectedRoute.jsx`) роль дээр үндэслэн хуудсуудыг хамгаална.
- Курсууд болон сургуулиудын жагсаалт/дэлгэрэнгүй хуудас бодит API мэдээлэл ашиглан харуулна.
