# Luck Ran Out — AI Game Hub

Trang giới thiệu và tải xuống chính thức của **Luck Ran Out**, ứng dụng giải trí & đấu trí đa nền tảng (**Windows · macOS · Linux**) tích hợp **17 trò chơi chuẩn luật quốc tế**, lõi AI Rust tốc độ cao, Sảnh Online PvP 1vs1 và Ma Sói Online có Voice Chat.

- **Trang tải chính thức:** https://joker4389.github.io/luck-ran-out/
- **Phiên bản mới nhất:** `v0.14.0` (Game Launcher UI toàn màn hình · Song ngữ ENG/VIE · Global Social Chat Chung/Riêng RLS & Gửi File lưu ổ cứng · Solitaire kéo thả 60 FPS · Shop Mở Khóa Chip & UNO)
- **Nền tảng hỗ trợ:** Windows Portable (`.exe`) · macOS Apple Silicon & Intel (`.dmg`) · Linux (`.AppImage`)
- **Công nghệ cốt lõi:** Rust + Tauri v2 + React + Supabase

---

## 17 Trò Chơi Tích Hợp

### Cờ Chiến Thuật (8 bộ môn — AI Cao Thủ & PvP 1vs1)
1. **Cờ Vây (Go / Baduk)** — 9×9, 13×13, 19×19 + 6 bài học nhập môn & AI Sensei
2. **Cờ Vua (Chess)** — Luật FIDE chuẩn quốc tế + Bộ quân cờ Gothic 3D AI
3. **Cờ Tướng (Xiangqi)** — Bàn 9×10 chạm khắc 3D + 6 bài sát cục & PvP 1vs1
4. **Cờ Caro (Gomoku)** — Bàn 15×15 / 19×19, lõi Rust Tactical & PvP 1vs1
5. **Cờ Tướng Mù / Cờ Úp** — 15 quân úp ấn triện 3D lật bài, AI không gian lận
6. **Cờ Lật (Othello / Reversi)** — Lật quân 3D Domino theo sóng + Alpha-Beta AI
7. **Cờ Đam (Checkers / Draughts)** — Nhảy ăn liên hoàn Multi-Jump & Phong Vua
8. **Cờ Thú (Dou Shou Qi)** — Chuột ăn Voi, Hổ/Sư tử nhảy sông, Bẫy & Hang

### Trí Tuệ / Puzzle (5 bộ môn)
9. **Sudoku 9×9** — 4 cấp độ duy nhất 1 lời giải, ghi chú nháp
10. **Dò Mìn (Minesweeper)** — 3 cấp độ vừa khít màn hình, an toàn nước đầu
11. **2048** — Cổ điển 4×4 & Vô cực 5×5 lưu kỷ lục
12. **Xếp Kim Cương Saga (Match-3)** — Màn vô cực, địa hình khuyết, băng 2 lớp & combo đặc biệt
13. **Klondike Solitaire** — Rút 1/3 lá, hoàn tác & tự động thu bài

### Dân Gian & Party (4 bộ môn)
14. **Cờ Cá Ngựa (Ludo VN)** — Chế độ 1 Xúc xắc (1/6) & 2 Xúc xắc (đổ đôi), xúc xắc 3D quay tròn
15. **Cờ Tỷ Phú Việt Nam (Monopoly)** — 28 địa danh Việt Nam + xúc xắc 3D
16. **Ô Ăn Quan Dân Gian** — Rải quân & ăn liên hoàn cùng AI Alpha-Beta
17. **Ma Sói (Werewolf Online & AI)** — 6–12 người, 9 lá bài Tarot Gothic 3D, chống gian lận RLS & Voice Chat WebRTC

---

## Coming Up Next (To-Do)

- **UNO — Đấu Bài 4 Màu Dùng Chip:** Trò chơi bài chiến thuật UNO chuẩn luật quốc tế, sử dụng Chip ảo giải trí để vào bàn, nhận thưởng cùng AI hoặc bạn bè.
- **Cửa Hàng Mở Khóa Tính Năng & Bộ Bài UNO:** Nâng cấp Cửa Hàng cho phép dùng Chip tích lũy từ chơi game, điểm danh & nhiệm vụ ngày để mua và mở khóa bộ bài UNO cùng các tính năng mở rộng mới.

---

## Cài Đặt Nhanh

- **Windows:** Tải file `LuckRanOut.exe` và mở chạy trực tiếp (Portable, không cần cài đặt, tự động cập nhật 1-Click).
- **macOS (Chip M & Intel):** Tải file `.dmg` tương ứng và kéo vào thư mục `Applications`. Nếu lần đầu mở bị Gatekeeper cảnh báo do ứng dụng chưa ký Apple Developer, mở Terminal chạy:
  ```bash
  xattr -cr "/Applications/Luck Ran Out.app"
  ```
- **Linux:** Tải file `.AppImage`, cấp quyền thực thi (`chmod +x LuckRanOut-*.AppImage`) và chạy trực tiếp.

---

## Bảo Mật & Quyền Riêng Tư

- Đăng nhập Google (Gmail) qua Supabase Auth dùng để đồng bộ hồ sơ, điểm số, danh hiệu, giao diện bàn cờ, Bảng Xếp Hạng và vào Sảnh Online.
- Toàn bộ dữ liệu cục bộ được mã hóa **AES-256-GCM + RSA-2048** thành file `.dat`.
- **Không** bán hay chia sẻ dữ liệu cá nhân cho bên thứ ba.

---

## Tác Giả, Bản Quyền & Giấy Phép

- **Ý tưởng & Tác giả:** Bảo Nam (Troy)
- **Bản quyền:** Copyright © 2026 **Bp-Solution**. All rights reserved.
- **AI License & Credits:** Đồng phát triển cùng AI (Google Gemini / Antigravity) · Phát hành miễn phí cho mục đích giải trí phi thương mại.
