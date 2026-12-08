# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | 5a1e452 | Hỏi trước (Manual) | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa thân hàm filterByStatus ở src/filters.js; 3 test phần A qua (pass 7/14); thử ' Done ' ra T3, done: 'false' và 1 là chưa xong, luôn trả mảng mới |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Chỉ sửa tệp src/filters.js để hoàn thiện hàm filterByStatus(tasks, status). Quy ước: một việc đã xong khi và chỉ khi done === true; mọi giá trị khác (false, không có done, 'false', 1) là chưa xong. status bỏ khoảng trắng hai đầu, không phân biệt hoa thường: 'all' lấy mọi việc, 'active' lấy việc chưa xong, 'done' lấy việc đã xong; giá trị khác (kể cả không truyền, null, số) lấy mọi việc và không báo lỗi. Luôn trả mảng mới giữ nguyên thứ tự, không làm thay đổi mảng hoặc phần tử đầu vào.
