# DuLand – Bất động sản

Website giới thiệu bất động sản **DuLand**: website tĩnh (HTML/CSS/JS), không cần build.

🌐 **Website:** [duland.tranvandu.cv](https://duland.tranvandu.cv)

---

## Cấu trúc thư mục

```
.
├── index.html            # Trang chủ
├── pages/                # Các trang con (phân khu, tin tức, liên hệ, album, 360°...)
└── assets/
    ├── css/              # app.css, slide.css
    ├── js/               # common.js (loader, hiệu ứng), các script khác
    ├── images/           # Hình ảnh, logo, favicon, icon app
    ├── fonts/            # Font chữ
    ├── data/             # webmanifest.json, dữ liệu JSON
    └── vendor/           # Thư viện bên thứ ba (Google Fonts...)
```

Mọi đường dẫn trong site là **đường dẫn tương đối**, nên chép thư mục đi đâu cũng chạy được.

## Chạy trên máy

Mở thẳng `index.html` cũng được, nhưng nên chạy qua server tĩnh vì một số script cần `http://`:

```bash
python -m http.server 8080
# hoặc
npx serve .
```

Sau đó mở http://localhost:8080.

## Thương hiệu

| File | Dùng ở đâu |
|---|---|
| `assets/images/logo.svg` | Logo chính (navy), header nền sáng |
| `assets/images/logo-white.svg` | Header nền tối |
| `assets/images/logo-grey.svg` | Footer |
| `assets/images/logo-gradient.svg` | Logo gradient động |
| `assets/images/logo-pattern.svg` | Dải hoa văn chạy ngang |
| `assets/images/favicon.ico`, `icon-*.png`, `apple-touch-icon.png`, `maskable-icon.png` | Favicon & icon app |
| `assets/js/common.js` (`.stroke-line`) | Nét vẽ logo trong màn hình loading |

Muốn đổi logo thì **thay file nhưng giữ nguyên tên file**; CSS đã trỏ sẵn tới các file này.

## Thông tin liên hệ

Hotline, địa chỉ, mạng xã hội và nút "Đặt vé" đang **tạm ẩn** bằng đoạn CSS ở cuối `assets/css/app.css`
(khối có comment `DuLand: tạm ẩn thông tin liên hệ cũ`). Khi có thông tin mới:

1. Sửa số điện thoại, link mạng xã hội trong `index.html` và `pages/*.html`.
2. Xoá đoạn CSS ẩn đó đi.

## Deploy

Site được deploy trên **Vercel**, tự động mỗi khi push lên nhánh `main`:

- Framework Preset: `Other`
- Build Command: *(để trống)*
- Output Directory: *(để trống)*
- Tên miền: `duland.tranvandu.cv` (cấu hình trong Vercel → Settings → Domains)

```bash
git add .
git commit -m "Cập nhật nội dung"
git push
```
