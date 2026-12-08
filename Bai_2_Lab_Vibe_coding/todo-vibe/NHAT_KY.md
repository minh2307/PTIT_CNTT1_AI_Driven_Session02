# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Nguyễn Sơn Minh
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): Antigravity (chế độ Hỏi trước / Manual)
- Chế độ đã dùng: Hỏi trước (Manual)
- Ngày làm: 2026-12-08

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Thêm được việc tên chỉ có khoảng trắng (`"   "`) vì mới kiểm chuỗi rỗng chưa `trim()` | `node ../starter/kiem_thu/chay.js 0`: trước sửa `# tests 8`, `# pass 7`, `# fail 1` (`not ok 7 - 0.7`: `node todo.js add "   "` mã thoát 0, in `Đã thêm #2:`); sau sửa `# pass 8`, `# fail 0` | Sửa: tự sửa tay hàm `validateTitle` trong `src/validator.js` dùng `trim()` để từ chối tên chỉ có khoảng trắng; chạy lại đạt 8/8 test |
| 1 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`; `node todo.js rename 1 "Đặt phòng họp tầng 3"` giữ `[x]` ở `list` | Giữ: lệnh `rename` tái sử dụng `validateId` và `validateTitle` nên từ chối đúng tên rỗng, khoảng trắng và số không hợp lệ |
| 2 | Chấp nhận ngày không có thật (`2026-02-30`, `2026-13-01`) vì mới kiểm mẫu `YYYY-MM-DD` chưa kiểm lịch | `node ../starter/kiem_thu/chay.js 2`: trước sửa `# tests 19`, `# pass 18`, `# fail 1` (`not ok 16 - 2.4`: `node todo.js add "In tài liệu" --due 2026-02-30` mã thoát 0); sau sửa `# pass 19`, `# fail 0` | Sửa: tự sửa tay `validateDueDate` đối chiếu lịch bằng `Date.UTC` để bác bỏ ngày không có thật như `2026-02-30`; chạy lại đạt 19/19 test |
| 3 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`; `node todo.js delete 2` rồi `delete 2` lần hai báo `Không có việc #2.` mã thoát 1 | Giữ: lệnh `delete` kiểm tra ID tồn tại bằng `validateId` và giữ nguyên `nextId` nên qua đủ 25/25 test |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | `todo.js`, `src/storage.js`, `src/validator.js`, `src/service.js` | 7 / 8 | 8 / 8 | 1 | 0 |
| 1 | `todo.js`, `src/service.js` | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | `todo.js`, `src/validator.js`, `src/service.js` | 18 / 19 | 19 / 19 | 1 | 0 |
| 3 | `todo.js`, `src/service.js` | 25 / 25 | 25 / 25 | 1 | 0 |
