<div align="center">

<img src="docs/brand-preview.png" alt="DuLand – Saigon Residences City" width="760">

# DuLand Residences

**Saigon Residences City**

Website giới thiệu dự án bất động sản DuLand. Đây là website tĩnh (HTML · CSS · JavaScript), không cần build và chạy được trên mọi host tĩnh.

🌐 **[duland.tranvandu.cv](https://duland.tranvandu.cv)**

![Static](https://img.shields.io/badge/site-static-2a3d56)
![No build](https://img.shields.io/badge/build-none-e5dbbd)
![Vercel](https://img.shields.io/badge/deploy-Vercel-000)

</div>

---

## Mục lục

- [Tính năng](#tính-năng)
- [Bộ nhận diện thương hiệu](#bộ-nhận-diện-thương-hiệu)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Chạy trên máy](#chạy-trên-máy)
- [Tour 360°](#tour-360)
- [Thông tin liên hệ (đang tạm ẩn)](#thông-tin-liên-hệ-đang-tạm-ẩn)
- [Deploy](#deploy)
- [Quy ước commit](#quy-ước-commit)
- [Tác giả](#tác-giả)

---

## Tính năng

- 🏙️ Trang chủ có banner động, video nền và màn hình loading vẽ dần logo DuLand
- 🗺️ Vị trí, bản đồ kết nối vùng, mặt bằng tổng thể, các phân khu
- 📰 Tin tức: tin dự án, tin báo chí, tin khác
- 🖼️ Album ảnh và tham quan 360°
- 📱 Responsive, cài được như ứng dụng (PWA manifest + bộ icon)

## Bộ nhận diện thương hiệu

<div align="center">
<img src="assets/images/icon-192.png" alt="Biểu tượng DuLand" width="96">
</div>

| Thành phần | Mô tả |
|---|---|
| Tên | **DuLand Residences** |
| Dòng phụ | `SAIGON RESIDENCES CITY` |
| Biểu tượng | Chữ **D** ôm tòa tháp cao tầng, đặt trên đóa **sen** và đường lượn sóng nước. Tòa tháp nói về đô thị và nơi an cư, hoa sen nói về nét Việt và sự thanh khiết, sóng nước gợi đến dòng sông Sài Gòn |
| Chữ logo | `DULAND` kiểu chữ có chân (serif) đậm, cổ điển và sang trọng |
| Màu | Navy `#2a3d56` · Champagne `#e5dbbd` · Trắng `#ffffff` · Navy tour 360° `#213c57` |

### File logo

Tất cả nằm trong `assets/images/`. CSS đã trỏ sẵn tới các file này, nên **muốn đổi logo chỉ cần thay file và giữ nguyên tên**.

| File | Dùng ở đâu |
|---|---|
| `logo.svg` | Logo chính màu navy, dùng trên nền sáng |
| `logo-white.svg` | Header trên nền tối |
| `logo-grey.svg` | Footer (màu champagne) |
| `logo-gradient.svg` | Logo gradient chuyển động |
| `logo-pattern.svg` | Dải hoa văn lặp ngang |
| `logo-360.svg` | Logo cắt sát viền, màu navy của tour, dùng trong tour 360° |
| `favicon.ico` | Favicon 16/32/48/64 px |
| `icon-192.png`, `icon-512.png`, `maskable-icon.png`, `apple-touch-icon.png` | Icon ứng dụng / PWA |

Logo trong **màn hình loading** không phải file ảnh. Nó là path SVG nằm trong `assets/js/common.js`, nên khi đổi logo phải thay riêng thuộc tính `d` của hai path `.stroke-line` (nét vẽ) và `.load-bottom` (phần tô).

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
│   ├── css/                    # app.css (giao diện chính, các tuỳ biến DuLand ở cuối file)
│   ├── js/                     # common.js (loader, hiệu ứng, popup 360°)
│   ├── images/                 # Ảnh, logo, favicon, icon ứng dụng
│   ├── fonts/                  # Font chữ
│   ├── media/                  # Video nền
│   ├── data/                   # webmanifest.json, dữ liệu tin tức (JSON)
│   ├── system/                 # paths.js, runtime.js (ánh xạ đường dẫn offline)
│   └── vendor/                 # Tài nguyên bên thứ ba
└── docs/                       # Ảnh minh hoạ cho README
```

> Mọi đường dẫn trong site đều là **đường dẫn tương đối**, nên chép thư mục đi đâu cũng chạy được.

## Chạy trên máy

Nên chạy qua một server tĩnh, vì một số script tải dữ liệu qua `http://`:

```bash
python -m http.server 8080
# hoặc
npx serve .
```

Sau đó mở **http://localhost:8080**.

## Tour 360°

Tour 360° là một **iframe nhúng từ dịch vụ bên ngoài** (`moonwebhub.online`), mở bằng nút `360°` trên header. Nội dung trong iframe không sửa được, nên logo DuLand được **phủ lên** đúng vị trí logo cũ của tour bằng CSS ở cuối `assets/css/app.css` (khối có comment `DuLand: tour 360°`):

- **Góc trái trên:** một lớp làm mờ nền, viền tan dần, che logo gốc của tour. Logo DuLand (`logo-360.svg`, navy, không hộp) nằm trên lớp mờ đó.
- **Thanh menu dưới** (chỉ hiện từ 1280px): logo DuLand đặt đúng chỗ logo cũ, nền kem `#fffbeb` giống thanh menu.

Số đo trong CSS lấy từ mã nguồn của tour. Nếu bên cung cấp tour đổi bố cục, chỉ cần chỉnh lại toạ độ trong khối CSS đó.

> ⚠️ Logo gốc của tour chỉ bị **che**, không bị xoá, vì nó nằm trên máy chủ của bên khác. Nội dung tour (ảnh 360°, tên phân khu) vẫn là của dự án gốc. Cách triệt để là đặt làm một tour 360° riêng mang thương hiệu DuLand.

## Thông tin liên hệ (đang tạm ẩn)

Hotline, địa chỉ, mạng xã hội và nút "Đặt vé" đang **tạm ẩn** bằng CSS ở cuối `assets/css/app.css` (khối có comment `DuLand: tạm ẩn thông tin liên hệ cũ`). Khi có thông tin mới:

1. Sửa số điện thoại và link mạng xã hội trong `index.html` và `pages/*.html`.
2. Xoá khối CSS ẩn đó.

## Deploy

Site chạy trên **Vercel** và tự deploy lại mỗi khi push lên nhánh `main`.

| Cài đặt | Giá trị |
|---|---|
| Framework Preset | `Other` |
| Build Command | *(để trống)* |
| Output Directory | *(để trống)* |
| Tên miền | `duland.tranvandu.cv` (Vercel → Settings → Domains) |

DNS: tạo bản ghi `CNAME` tên `duland`, trỏ tới `cname.vercel-dns.com`.

```bash
git add .
git commit -m "feat: describe the change"
git push
```

## Quy ước commit

Commit viết bằng tiếng Anh, theo dạng `loại(phạm vi): mô tả`.

| Tiền tố | Ý nghĩa |
|---|---|
| `feat:` | Thêm tính năng hoặc nội dung mới |
| `fix:` | Sửa lỗi |
| `style:` | Thay đổi giao diện, CSS |
| `brand:` | Logo, màu sắc, tên thương hiệu |
| `docs:` | Tài liệu, README |
| `chore:` | Việc lặt vặt (cấu hình, dọn dẹp) |

Ví dụ: `style(360): cover the tour logo with the DuLand logo`

## Tác giả

Phát triển bởi **[Zr1409](https://github.com/Zr1409)**.

---

<div align="center">

© DuLand Residences · Saigon Residences City · <a href="https://duland.tranvandu.cv">duland.tranvandu.cv</a>

</div>
