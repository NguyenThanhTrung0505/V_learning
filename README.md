# V-Learning

Ứng dụng web React để xem khóa học, quản lý tài khoản và quản trị khóa học/người dùng.

## Công nghệ

- React 19 và Vite
- React Router, Ant Design, SCSS/Tailwind CSS
- Zustand, Axios

## Cài đặt và chạy

Cần cài Node.js và npm. Tại thư mục dự án, chạy:

```sh
npm install
```

Tạo file `.env` tại thư mục gốc và khai báo URL API cùng token header Cybersoft:

```dotenv
VITE_API_URL=<API base URL>
VITE_TOKEN_CYBERSOFT=<Cybersoft token>
```

Các biến `VITE_*` được nhúng vào mã phía trình duyệt khi build; không dùng chúng để lưu bí mật riêng tư.

```sh
npm run dev
npm run build
npm run lint
npm run preview
```

Backend không nằm trong repository này. Dự án hiện chưa cấu hình script test hoặc type-check.
