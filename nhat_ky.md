# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | 5a1e452 | Hỏi trước (Manual) | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa thân hàm filterByStatus ở src/filters.js; 3 test phần A qua (pass 7/14); thử ' Done ' ra T3, done: 'false' và 1 là chưa xong, luôn trả mảng mới |
| 2 | B | 696fb45 | Hỏi trước (Manual) | src/report.js | tests 14, pass 9, fail 5 | Giữ | Diff chỉ sửa thân hàm countOverdueByAssignee ở src/report.js; 2 test phần B qua (pass 9/14); thử TZ=America/New_York lúc 00:30 ngày 08/12 ra { Nam: 2, Linh: 1, 'Chưa giao': 1 }, now không hợp lệ ném đúng lỗi |
| 3 | C | 54bd38d | Hỏi trước (Manual) | src/tasks.js | tests 14, pass 12, fail 2 | Giữ | Diff chỉ sửa thân hàm renameTask ở src/tasks.js; 3 test phần C qua (pass 12/14); thử 60 ký tự hợp lệ, 61 ký tự, chuỗi toàn dấu cách, null và mã T9 ném đúng thông báo, danh sách gốc giữ nguyên |
| - | D | 4ade5de | Không dùng agent | src/tabs.js | tests 14, pass 14, fail 0 | Giữ | Hoàn thiện hàm renderTabs ở src/tabs.js; 14/14 test qua (pass 14, fail 0); thử 'ACTIVE' ra 'Tất cả (6) · [Đang làm (5)] · Đã xong (1)', null chọn Tất cả |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Chỉ sửa tệp src/filters.js để hoàn thiện hàm filterByStatus(tasks, status). Quy ước: một việc đã xong khi và chỉ khi done === true; mọi giá trị khác (false, không có done, 'false', 1) là chưa xong. status bỏ khoảng trắng hai đầu, không phân biệt hoa thường: 'all' lấy mọi việc, 'active' lấy việc chưa xong, 'done' lấy việc đã xong; giá trị khác (kể cả không truyền, null, số) lấy mọi việc và không báo lỗi. Luôn trả mảng mới giữ nguyên thứ tự, không làm thay đổi mảng hoặc phần tử đầu vào.

### Lượt 2
Chỉ sửa tệp src/report.js để hoàn thiện hàm countOverdueByAssignee(tasks, now). Trả đối tượng { tên: số_việc_quá_hạn }, chỉ gồm người có ít nhất 1 việc quá hạn (không ai trả {}). Việc quá hạn là việc chưa xong (done !== true) có due (YYYY-MM-DD) nhỏ hơn ngày của now theo giờ máy (dùng getFullYear/getMonth/getDate để đúng mọi múi giờ; đúng ngày hôm nay chưa quá hạn; due null/rỗng/thiếu không tính). Tên người bỏ khoảng trắng hai đầu, nếu rỗng/null/thiếu thì ghi 'Chưa giao'. Nếu now không phải Date hợp lệ thì ném Error('Thời điểm không hợp lệ'). Không đổi mảng hay phần tử đầu vào.

### Lượt 3
Chỉ sửa tệp src/tasks.js để hoàn thiện hàm renameTask(list, id, newTitle). Trả mảng mới với việc có mã id mang tiêu đề mới đã bỏ khoảng trắng hai đầu, giữ nguyên các trường khác và các việc khác, không đổi list gốc. Kiểm tra dữ liệu nhập: nếu newTitle không phải chuỗi hoặc rỗng sau trim thì ném Error('Tiêu đề phải là chuỗi khác rỗng'); nếu dài hơn 60 ký tự sau trim thì ném Error('Tiêu đề tối đa 60 ký tự'); nếu không có việc mã id thì ném Error('Không có việc ' + id).
