# ÔnIT · Nhập môn Công nghệ thông tin

Giải nén cả thư mục nếu nhận bản ZIP. Nhấp đúp **index.html** và chọn Chrome hoặc Edge. Dùng được ngay cả khi máy chưa từng kết nối Internet. Giữ nguyên các thư mục `src`, `content`, `docs` cạnh tệp HTML.

## Ôn tập

- Chọn **Đổi chủ đề** để chuyển giữa 7 bộ bài, mỗi bộ có 50 câu. Mỗi bộ giữ tiến độ riêng.
- **Làm bài** chấm ngay lần chọn đầu, giải thích đáp án và dẫn đến trang PDF. Dùng phím A–D để trả lời, ← và → để chuyển câu. Bấm số câu để đi thẳng đến câu đó.
- **Kết quả** tổng hợp số đúng, sai, bỏ trống và liệt kê câu sai. Có thể quay lại làm tiếp. **Làm lại** xóa lựa chọn của chủ đề đang mở và trộn lại vị trí đáp án. Các đánh dấu vẫn được giữ.
- **Xem đáp án** hiện cả bộ đề kèm lời giải. **Lý thuyết** có 54 mục tóm tắt tiếng Việt, thuật ngữ, sơ đồ và ví dụ. Bấm biểu tượng đánh dấu để đưa một câu vào **Đã lưu**.
- Nhấn **/** hoặc **Ctrl+K** để tìm. Thử `bo nho ao`, `CSMA/CD`, `phan biet ram va rom`, `#12` hoặc `câu 12`. Lọc theo chủ đề, chọn thẻ câu hỏi, lý thuyết hay trang PDF. Có thể mở một đáp án hoặc bật **Hiện tất cả đáp án**. Esc đóng tìm kiếm.

## Phạm vi và lưu trữ

Nội dung được biên soạn từ 7 tệp PDF trong `docs`. Phần lý thuyết diễn giải các ý chính bằng tiếng Việt. Câu hỏi luyện tập có cả ví dụ và phép tính mới dựa trên bài giảng. Số trang chỉ vị trí thực trong file PDF, có thể khác số in trên slide. Trình đọc PDF cần hỗ trợ `#page=` để nhảy tới trang.

Tra cứu dùng ngân hàng câu hỏi và chỉ mục văn bản cục bộ, có hỗ trợ một số từ đồng nghĩa Anh–Việt. Không sinh câu trả lời tự do. Công thức, bảng và chữ trong hình có thể thiếu hoặc sai thứ tự khi trích xuất. Dùng liên kết PDF để đối chiếu. Ở trang 93 của bài lưu trữ, thời gian truyền một sector được tính lại theo dữ kiện của đề.

Tiến độ và câu đã lưu dùng `localStorage` của trình duyệt trên máy. Đổi đường dẫn, trình duyệt, hồ sơ, xóa dữ liệu trang hoặc đóng cửa sổ riêng tư có thể làm mất tiến độ. Nếu trình duyệt chặn lưu, ứng dụng hiển thị cảnh báo và vẫn hoạt động trong phiên hiện tại. Không có tài khoản, máy chủ, API, thư viện CDN hoặc dịch vụ theo dõi.

## Dành cho người phát triển

- `src/catalog.js` đọc từng chủ đề, gán mã câu ổn định theo đề và đáp án đúng, cân bằng vị trí A–D theo lượt làm.
- `src/search.js` chuẩn hóa tiếng Việt, tạo chỉ mục trong bộ nhớ, xếp hạng, tra thuật ngữ và xử lý lỗi gõ.
- `src/app.js` quản lý giao diện, điều hướng bằng hash, chấm điểm và lưu trạng thái. CSS, biểu tượng và hình minh họa nằm trong `src`.
- Các thẻ script cổ điển trong `index.html` cho phép chạy từ `file://`. Thứ tự thẻ chủ đề là thứ tự trong hộp chọn. Không cần bước biên dịch.

### Thêm chủ đề

1. Chép PDF vào `docs`. Tạo `content/demo.js` dạng UTF-8 như mẫu dưới đây. Dùng mã chủ đề duy nhất gồm chữ thường a–z, chữ số và dấu gạch ngang.
2. Trong `index.html`, thêm `<script src="content/demo.js"></script>` sau các bài hiện có, trước `content/pages.js`.
3. Chạy `python tools/index_docs.py` để tạo lại chỉ mục khi thêm hoặc thay đổi PDF. Riêng công cụ này cần Python có PyMuPDF. Chỉnh câu hỏi hoặc lý thuyết chỉ cần tải lại trang.
4. Chạy `node tools/check.cjs` với Node.js 22 để kiểm tra cấu trúc, tính duy nhất, tham chiếu trang, trộn đáp án và tra cứu. Người học không cần cài Node.js hoặc Python.

```js
addTopic('demo', 'Chủ đề minh họa', 'demo.pdf', `
#1 Đơn vị dữ liệu|Byte · Bit|Một byte gồm 8 bit.|Số byte > Nhân 8 > Số bit|Hai byte có 16 bit.
1|Bốn byte chứa bao nhiêu bit?|32|4|8|16|Nhân số byte với 8 được 4 × 8 = 32 bit.
`);
```

Mỗi dòng mục học bắt đầu bằng `#` kèm số trang và tiêu đề, sau đó là thuật ngữ, tóm tắt, các bước sơ đồ ngăn bởi ` > ` và ví dụ. Mỗi mục cần ít nhất một câu hỏi. Dòng câu hỏi gồm số trang, câu hỏi, **đáp án đúng**, ba phương án nhiễu và giải thích. Ngăn các trường bằng `|` và giữ mỗi dòng trọn vẹn. Tránh dùng ký tự phân cách trong nội dung. Có thể thêm bao nhiêu câu và mục tùy nhu cầu.

Khi phân phối, chép `index.html`, `src`, `content`, `docs` và hướng dẫn này cùng nhau. Có thể kèm `tools` để người khác phát triển tiếp.
