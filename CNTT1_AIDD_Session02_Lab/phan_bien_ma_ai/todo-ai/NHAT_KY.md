# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Nguyễn Sơn Minh
- Lớp: CNTT1
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh `delete <số>` và `clear` vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show 7af84e5 -- todo.js`: chỉ đổi chữ trong chuỗi; `node todo.js abc` in câu hướng dẫn có `delete` và `clear`, mã thoát 1 |
| `todo.js` dòng 11–12 (bảng `commands`) | Giữ | Ánh xạ lệnh `delete` sang `tasks.removeTask(args[0])` và `clear` sang `tasks.clearDone()` đúng phạm vi | `git show 7af84e5 -- todo.js`: chỉ thêm 2 dòng khai báo lệnh; sau khi sửa `src/tasks.js` thì `node ../chay_test.js` qua đủ test `delete` và `clear` |
| `src/store.js` dòng 4–5 (`DATA_FILE = 'todos.json'`) | Loại bỏ | Tự ý đổi đường dẫn `path.join(__dirname, '..', 'todos.json')` sang tương đối ngoài yêu cầu, làm sai hợp đồng khi chạy từ thư mục khác | `git diff 059a64c 7af84e5 -- src/store.js` thấy mất `path.join(__dirname, '..')`; trước sửa `node ../chay_test.js` báo `not ok 8 - 0.8`; khôi phục bằng `git restore --source=HEAD~1 src/store.js` thì test `0.8` qua |
| `src/tasks.js` dòng 1 (`require('node:fs')`) | Loại bỏ | Nạp trực tiếp `node:fs` ở tầng nghiệp vụ là thừa vì thao tác lưu tệp đã đóng gói trong `./store` | `git show 7af84e5 -- src/tasks.js` thấy thêm `require('node:fs')` chỉ để gọi nhầm `fs.writeJsonSync`; bỏ dòng này và dùng `store.save` thì qua đủ 28/28 test |
| `src/tasks.js` dòng 55–61 (hàm `removeTask`) | Sửa | Dùng `Number(idText)` thay vì `parseId(idText)` nên không bắt thiếu số hoặc chữ cái, và thiếu kiểm tra `index === -1` khiến `splice(-1, 1)` xóa nhầm việc cuối | Trước sửa `node ../chay_test.js` đỏ ở `3.2`, `3.3`, `3.4` (`node todo.js delete 9` mã thoát 0, in `Đã xóa #3: In tài liệu`); sửa dùng `parseId` và ném `UserError` khi `index === -1` thì `3.1`–`3.6` qua 6/6 |
| `src/tasks.js` dòng 63–66 và 68–71 (lọc việc trong `clearDone` và `module.exports`) | Giữ | Lọc đúng các việc chưa xong (`!t.done`), đếm đúng `removed`, giữ nguyên `data.nextId` để không dùng lại số cũ và xuất đủ hàm | `git show 7af84e5 -- src/tasks.js` giữ nguyên `nextId` trong `data`; sau khi sửa dòng lưu tệp, `node ../chay_test.js` qua cả `4.1`, `4.2`, `4.3` |
| `src/tasks.js` dòng 67 (`fs.writeJsonSync` trong `clearDone`) | Sửa | Gọi hàm `fs.writeJsonSync` không có trong `node:fs` chuẩn của Node (hàm của gói ngoài `fs-extra`), làm lệnh `clear` văng `TypeError` | `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`; trước sửa `node ../chay_test.js` lỗi `TypeError: fs.writeJsonSync is not a function`; đổi thành `store.save({ ...data, tasks: remaining })` thì `4.1`–`4.3` qua 3/3 |
