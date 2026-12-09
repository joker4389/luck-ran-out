# Luck Ran Out — AI Game Hub

Trang giới thiệu và tải xuống **Luck Ran Out**, ứng dụng Windows portable tích hợp 7 bộ môn cờ chiến thuật, AI Sensei, xếp hạng kỳ thủ, sảnh online và đấu PvP 1vs1.

- Trang hiện tại: https://joker4389.github.io/luck-ran-out/
- Bản tải mới nhất trong source redesign: `v0.7.1`
- Nền tảng: Windows Portable
- Công nghệ ứng dụng: Rust + Tauri + Supabase

## Tính năng chính

- 7 bộ môn: Cờ Vây, Cờ Vua, Cờ Tướng, Cờ Caro, Cờ Tướng Mù, Cờ Lật và Cờ Đam.
- Luyện tập cùng AI Sensei.
- Xếp hạng kỳ thủ, đồng bộ điểm số, danh hiệu và lịch sử ván đấu.
- Sảnh giao lưu online, chat và đấu PvP 1vs1.
- Chạy bằng một file `.exe`, không cần cài đặt.
- Giao diện sáng/tối và hiển thị tốt trên điện thoại.

## Cấu trúc source

```text
.
├── README.md
├── index.html
└── assets/
    ├── css/
    │   ├── base.css
    │   ├── hero.css
    │   ├── stats.css
    │   ├── games.css
    │   ├── features.css
    │   ├── releases.css
    │   ├── privacy.css
    │   ├── source.css
    │   └── responsive.css
    ├── js/
    │   ├── games-filter.js
    │   └── copy-hash.js
    └── downloads/
        └── luck-ran-out-source.zip
```

`index.html` chỉ chứa cấu trúc nội dung. Toàn bộ giao diện được tách theo từng phần trong `assets/css/`, còn hành vi lọc bộ môn và sao chép SHA-256 nằm trong `assets/js/`.

## Chạy thử ở máy local

Có thể mở trực tiếp `index.html`, hoặc chạy một static server đơn giản:

```bash
python -m http.server 8000
```

Sau đó mở:

```text
http://localhost:8000
```

## Đưa lên GitHub Pages

1. Giải nén gói source.
2. Đặt `README.md`, `index.html` và thư mục `assets/` vào thư mục gốc của repository, hoặc vào thư mục `docs/` nếu GitHub Pages đang trỏ tới đó.
3. Commit và push lên GitHub.
4. Trong repository, mở **Settings → Pages** và chọn đúng branch/thư mục chứa `index.html`.
5. Chờ GitHub Pages build xong rồi kiểm tra lại trang và nút tải xuống.

## Cập nhật phiên bản mới

Dữ liệu release trong bản redesign hiện là snapshot ngày 09/12/2026:

| Phiên bản | Dung lượng | Ngày phát hành |
| --- | ---: | --- |
| v0.7.1 | 15.2 MB | 09/12/2026 |
| v0.7.0 | 15.1 MB | 09/12/2026 |

Khi phát hành bản mới, cần cập nhật đồng bộ:

- Badge phiên bản mới nhất ở hero.
- Link và nhãn nút tải `LuckRanOut.exe`.
- Dung lượng, ngày phát hành và SHA-256.
- Danh sách release ở cuối trang.

Link tải có dạng:

```text
https://github.com/joker4389/luck-ran-out/releases/download/<tag>/LuckRanOut.exe
```

## Bảo mật

Luck Ran Out sử dụng đăng nhập Google thông qua Supabase Auth để hiển thị tên, ảnh đại diện, đồng bộ điểm số, danh hiệu, lịch sử ván đấu, đồng thời hỗ trợ sảnh giao lưu, chat và PvP 1vs1.

Ứng dụng không chia sẻ hay bán dữ liệu cá nhân cho bên thứ ba. Dữ liệu cục bộ được mã hóa AES-256-GCM + RSA-2048 thành file `.dat`. Người dùng có thể đăng xuất hoặc yêu cầu xóa dữ liệu bất cứ lúc nào.

## License

Chưa khai báo license cho repository này.
