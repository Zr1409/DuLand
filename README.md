<div align="center">

<img src="docs/brand-preview.png" alt="DuLand Residences" width="720">

# DuLand Residences

**Website giới thiệu bất động sản DuLand**: website tĩnh (HTML · CSS · JavaScript), không cần build, chạy được ở bất kỳ host tĩnh nào.

🌐 **[duland.tranvandu.cv](https://duland.tranvandu.cv)**

![Static](https://img.shields.io/badge/site-static-2a3d56)
![No build](https://img.shields.io/badge/build-none-e5dbbd)
![Vercel](https://img.shields.io/badge/deploy-Vercel-000)

</div>

---

## Mục lục

- [Tính năng](#tính-năng)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Chạy trên máy](#chạy-trên-máy)
- [Bộ nhận diện thương hiệu](#bộ-nhận-diện-thương-hiệu)
- [Tour 360°](#tour-360)
- [Thông tin liên hệ (đang tạm ẩn)](#thông-tin-liên-hệ-đang-tạm-ẩn)
- [Deploy](#deploy)
- [Quy ước commit](#quy-ước-commit)

---

## Tính năng

- 🏡 Trang chủ có banner động, video nền, màn hình loading vẽ logo DuLand
- 🗺️ Vị trí và bản đồ kết nối vùng, mặt bằng, các phân khu
- 📰 Tin tức: tin nội bộ, tin báo chí, tin khác
- 🖼️ Album ảnh, tham quan 360°
- 📱 Responsive, cài được như ứng dụng (PWA manifest + icon)

## Cấu trúc thư mục

```
.
├── index.html                  # Trang chủ
├── pages/                      # Các trang con
│   ├── phan-khu--*.html        #   Phân khu
│   ├── tin-tuc*.html           #   Tin tức
│   ├── album--*.html           #   Album ảnh
│   ├── virtual-360.html        #   Tour 360°
│   └── embed/                  #   Trang nhúng tour 360°
├── assets/
│   ├── css/                    # app.css (giao diện chính), slide.css...
│   ├── js/                     # common.js (loader, hiệu ứng, popup 360°)...
│   ├── images/                 # Hình ảnh, logo, favicon, icon app
│   ├── fonts/                  # Font chữ
│   ├── media/                  # Video nền
│   ├── data/                   # webmanifest.json, dữ liệu tin tức (JSON)
│   ├── system/                 # paths.js, runtime.js (ánh xạ đường dẫn offline)
│   └── vendor/                 # Tài nguyên bên thứ ba (Google Fonts, ảnh báo chí)
└── docs/                       # Ảnh minh hoạ cho README
```

> Mọi đường dẫn trong site là **đường dẫn tương đối**, nên chép thư mục đi đâu cũng chạy được.

## Chạy trên máy

Nên chạy qua server tĩnh, vì một số script tải dữ liệu bằng `http://`:

```bash
python -m http.server 8080
# hoặc
npx serve .
```

Sau đó mở **http://localhost:8080**.

## Bộ nhận diện thương hiệu

| Thành phần | Giá trị |
|---|---|
| Tên | **DuLand Residences** |
| Biểu tượng | Hai chiếc lá đối xứng ôm mái nhà: *đất* (Land), sinh sôi, an cư |
| Chữ logo | `DULAND` kiểu chữ hoa thanh mảnh, nét thanh nét đậm · dòng phụ `RESIDENCES` |
| Màu chính | Navy `#2a3d56` · Champagne `#e5dbbd` · Trắng `#ffffff` |

### File logo

| File | Dùng ở đâu |
|---|---|
| `assets/images/logo.svg` | Logo chính (navy), dùng trên nền sáng |
| `assets/images/logo-white.svg` | Header trên nền tối |
| `assets/images/logo-grey.svg` | Footer, chữ màu champagne |
| `assets/images/logo-gradient.svg` | Logo gradient chuyển động |
| `assets/images/logo-pattern.svg` | Dải hoa văn lặp ngang |
| `assets/images/logo-360.svg` | Logo cắt sát viền, màu navy của tour, dùng trong tour 360° |
| `assets/images/favicon.ico` | Favicon (16/32/48/64 px) |
| `assets/images/icon-192.png`, `icon-512.png`, `maskable-icon.png`, `apple-touch-icon.png` | Icon ứng dụng / PWA |
| `assets/js/common.js` (`.stroke-line`, `.load-bottom`) | Nét vẽ và phần tô logo trong màn hình loading |

**Muốn đổi logo**, hãy thay file nhưng **giữ nguyên tên file**, vì CSS đã trỏ sẵn tới các file này. Logo trong màn hình loading là path SVG nằm trong `common.js`, nên phải thay riêng thuộc tính `d` của hai path `.stroke-line` và `.load-bottom`.

## Tour 360°

Tour 360° là một **iframe nhúng từ dịch vụ bên ngoài** (`moonwebhub.online`), mở từ nút `360°` trên header. Nội dung bên trong iframe không chỉnh sửa được, nên logo DuLand được **phủ lên** vị trí logo cũ của tour bằng CSS ở cuối `assets/css/app.css` (khối có comment `DuLand: tour 360°`):

- Logo dùng `assets/images/logo-360.svg`: bản cắt sát viền, màu navy `#213c57` của tour
- Nền kem (`#fffbeb` → `#fefce8`), bo góc và đổ bóng lấy đúng theo thanh menu của tour, để hai bên liền mạch
- Góc trái trên: logo DuLand (navy, không hộp) đặt đúng vị trí logo gốc, phía sau có lớp mờ nhỏ ôm sát để che logo cũ
- Thanh menu dưới (chỉ có từ 1280px): logo đặt đúng chỗ logo cũ, cỡ 44px và 56px từ 1536px

Số đo trong CSS lấy từ mã nguồn của tour. Nếu bên cung cấp tour đổi bố cục, chỉ cần chỉnh lại toạ độ trong khối CSS đó. Cách triệt để hơn là đặt làm tour 360° riêng mang thương hiệu DuLand.

## Thông tin liên hệ (đang tạm ẩn)

Hotline, địa chỉ, mạng xã hội và nút "Đặt vé" đang **tạm ẩn** bằng CSS ở cuối `assets/css/app.css` (khối có comment `DuLand: tạm ẩn thông tin liên hệ cũ`). Khi có thông tin mới:

1. Sửa số điện thoại và link mạng xã hội trong `index.html` và `pages/*.html`.
2. Xoá khối CSS ẩn đó.

## Deploy

Site được deploy trên **Vercel** và tự động deploy lại mỗi khi push lên nhánh `main`.

| Cài đặt | Giá trị |
|---|---|
| Framework Preset | `Other` |
| Build Command | *(để trống)* |
| Output Directory | *(để trống)* |
| Tên miền | `duland.tranvandu.cv` (Vercel → Settings → Domains) |

DNS: tạo bản ghi `CNAME` với tên `duland` trỏ tới `cname.vercel-dns.com`.

```bash
git add .
git commit -m "feat: mô tả thay đổi"
git push
```

## Quy ước commit

| Tiền tố | Ý nghĩa |
|---|---|
| `feat:` | Thêm tính năng hoặc nội dung mới |
| `fix:` | Sửa lỗi |
| `style:` | Thay đổi giao diện, CSS |
| `brand:` | Logo, màu sắc, tên thương hiệu |
| `docs:` | Tài liệu, README |

---

<div align="center">

© DuLand Residences · <a href="https://duland.tranvandu.cv">duland.tranvandu.cv</a>

</div>
