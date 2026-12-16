addTopic('is', 'Hệ thống thông tin và cơ sở dữ liệu', 'NMCNTT-Information-System_rev.pdf', `
#3 Cơ sở dữ liệu và DBMS|Database · Flat file · Schema · Subschema · Data independence|Cơ sở dữ liệu (CSDL) tổ chức dữ liệu có liên hệ để khai thác từ nhiều góc nhìn. Hệ quản trị CSDL (DBMS) thực hiện yêu cầu của ứng dụng. Lược đồ mô tả toàn bộ cấu trúc, lược đồ con mô tả phần liên quan đến một nhóm người dùng. Độc lập dữ liệu giúp thay đổi cách tổ chức mà ít ảnh hưởng ứng dụng.|Người dùng > Ứng dụng > DBMS > Dữ liệu lưu trữ|Cùng CSDL trường học, sinh viên xem điểm cá nhân, phòng đào tạo xem thống kê cả lớp. Mỗi bên có một góc nhìn phù hợp.
3|Một trường muốn xem kết quả theo sinh viên, môn hoặc lớp từ cùng kho dữ liệu. Vì sao chọn CSDL có liên kết thay cho tệp phẳng đơn giản?|Có thể khai thác dữ liệu từ nhiều góc nhìn|Mỗi góc nhìn phải lưu thành một bản sao riêng|Mọi bảng đều cần có cùng số dòng|Có thể bỏ mọi liên kết giữa các bản ghi|Mã sinh viên, môn và lớp cho phép nối các mục liên quan và tổng hợp theo nhiều tiêu chí.
4|Mô tả cấu trúc toàn bộ cơ sở dữ liệu gọi là gì?|Schema|Subschema|Tuple|Index|Lược đồ mô tả cấu trúc tổng thể mà DBMS quản lý.
4|Mô tả riêng phần CSDL phù hợp với nhu cầu một nhóm người dùng gọi là gì?|Lược đồ con|Giao dịch|Khóa độc quyền|Tệp tuần tự|Subschema giới hạn góc nhìn vào phần liên quan.
5|Lớp phần mềm nào thao tác CSDL theo yêu cầu của ứng dụng?|DBMS|Trình gỡ lỗi|Bộ nạp|Trình duyệt|Hệ quản trị tiếp nhận yêu cầu và làm việc với dữ liệu.
5|Một CSDL lưu trên nhiều máy phối hợp được gọi là gì?|CSDL phân tán|Tệp phẳng|Chỉ mục|Lược đồ con|Phân tán mô tả cách dữ liệu được bố trí trên nhiều máy.
5|Đổi cách lưu dữ liệu mà ứng dụng vẫn dùng được như cũ minh họa tính chất nào?|Độc lập dữ liệu|Dư thừa dữ liệu|Mất cập nhật|Xung đột băm|Data independence tách thay đổi tổ chức khỏi mã ứng dụng.
6|Theo mô hình phân lớp, thứ tự nào đi từ người dùng đến dữ liệu?|Người dùng → ứng dụng → DBMS → CSDL|Người dùng → DBMS → ứng dụng → CSDL|Ứng dụng → người dùng → CSDL → DBMS|Người dùng → CSDL → ứng dụng → DBMS|Ứng dụng chuyển yêu cầu tới DBMS để truy cập kho thực.

#7 Mô hình quan hệ và thiết kế|Relational model · Relation · Attribute · Tuple · Decomposition|Mô hình dữ liệu mô tả cách nhìn CSDL, có thể theo quan hệ, phân cấp hay hướng đối tượng. Trong mô hình quan hệ, bảng là quan hệ, cột là thuộc tính, hàng là bộ. Trộn nhiều khái niệm dễ gây lặp hoặc mất dữ liệu khi xóa. Phân rã không mất mát cho phép nối lại đúng dữ liệu ban đầu.|Bảng sinh viên và lớp > Tách theo khái niệm > Giữ mã lớp chung > Nối lại khi cần|Lưu tên lớp một lần trong bảng Lớp. Bảng SinhVien chỉ giữ mã lớp. Xóa sinh viên cuối cùng không làm mất tên lớp.
7|Cách nhìn khái niệm về tổ chức CSDL được gọi là gì?|Mô hình dữ liệu|Địa chỉ vật lý|Nhật ký giao dịch|Gói tin|Mô hình quan hệ và phân cấp là hai cách biểu diễn khác nhau.
8|Trong mô hình quan hệ, mỗi bảng được gọi là gì?|Relation|Tuple|Attribute|Bucket|Một quan hệ biểu diễn tập các bộ cùng cấu trúc.
8|Cột NgaySinh trong bảng SinhVien là gì?|Thuộc tính|Bộ|Quan hệ riêng|Giao dịch|Attribute mô tả một đặc trưng của các bản ghi.
9|Một hàng chứa mã, tên và địa chỉ của một nhân viên gọi là gì?|Tuple|Schema|Attribute|DBMS|Một bộ mang các giá trị thuộc tính của bản ghi.
10|Lặp tên phòng trên mọi hàng nhân viên phòng đó gây vấn đề nào?|Dư thừa dữ liệu|Độc lập dữ liệu|Mất kết nối mạng|Xung đột băm|Một thông tin phải lưu và có thể phải sửa ở nhiều nơi.
10|Xóa nhân viên cuối làm mất luôn thông tin phòng ban. Đây là lỗi thiết kế nào?|Bất thường khi xóa|Mất cập nhật đồng thời|Tràn bộ nhớ|Va chạm khóa băm|Hai khái niệm bị gộp trong cùng một quan hệ.
11|Khi tách bảng NhânViên và Phòng, vì sao thường giữ MãPhòng ở cả hai?|Duy trì liên kết|Nhân đôi mọi thuộc tính|Ngăn việc nối bảng|Đổi tên toàn bộ bản ghi|Cột chung cho phép ghép nhân viên với phòng phù hợp.
11|Điều kiện nào thể hiện phân rã không mất mát?|Nối lại thu đúng quan hệ ban đầu|Các bảng có cùng số cột|Mọi bảng phải còn một hàng|Không được lặp bất kỳ cột nào|Phép nối khôi phục dữ liệu, không thiếu và không sinh bộ giả.

#12 Phép toán quan hệ và SQL|Select · Project · Join · INSERT · UPDATE · DELETE|Trong đại số quan hệ, chọn lọc hàng, chiếu lấy cột và nối ghép thông tin từ nhiều bảng. Trong SQL, danh sách sau SELECT chỉ các cột trả về, WHERE đặt điều kiện lọc hàng. INSERT thêm, UPDATE sửa, DELETE xóa bản ghi.|Nối theo MaLop > Lọc lớp A > Lấy cột HoTen|SELECT HoTen FROM SinhVien WHERE MaLop = 'A' trả tên sinh viên lớp A. Danh sách cột tương ứng phép chiếu, điều kiện tương ứng phép chọn.
13|Trong đại số quan hệ, lấy các hàng có điểm từ 8 trở lên dùng phép nào?|SELECT|PROJECT|JOIN|INSERT|Phép chọn giữ lại những bộ thỏa điều kiện.
14|Chỉ giữ hai cột Tên và ĐịaChỉ của bảng nhân viên là phép gì?|PROJECT|SELECT theo hàng|JOIN|DELETE|Phép chiếu chỉ định tập thuộc tính cần lấy.
15|Ghép SinhVien và Lop theo MaLop để lấy tên lớp cần phép gì?|JOIN|PROJECT đơn lẻ|INSERT|DELETE|Phép nối ghép các bộ theo điều kiện chung.
15|Bảng Lớp có một dòng A và một dòng B. Bảng SinhVien có 3 bạn lớp A, 2 bạn lớp C. INNER JOIN theo mã lớp tạo mấy dòng?|3|2|5|6|Chỉ A xuất hiện ở cả hai bảng. Mỗi sinh viên lớp A ghép với một dòng lớp, B và C không có cặp khớp.
16|SQL nào lấy cột Ten của nhân viên thuộc phòng 2?|SELECT Ten FROM NV WHERE Phong = 2|SELECT Phong FROM NV WHERE Ten = 2|DELETE FROM NV WHERE Phong = 2|UPDATE NV SET Phong = 2|Ten là cột trả về, WHERE lọc theo phòng.
16|Trong SQL, thành phần nào giới hạn các hàng được UPDATE?|WHERE|SET|INTO|VALUES|WHERE xác định bản ghi đích, SET xác định giá trị mới.
16|Lệnh SQL nào thêm một bản ghi mới?|INSERT INTO|UPDATE|DELETE|SELECT|INSERT INTO thêm hàng thay vì sửa hàng đang có.
16|Lệnh nào đổi địa chỉ của một nhân viên có sẵn?|UPDATE|INSERT|SELECT|JOIN|UPDATE kết hợp SET để gán giá trị mới.
16|DELETE FROM NV WHERE Ma = 7 tác động thế nào?|Xóa hàng có Ma bằng 7|Xóa cột Ma|Xóa cấu trúc bảng NV|Đặt Ma của mọi hàng bằng 7|DELETE loại bản ghi phù hợp và giữ cấu trúc bảng.

#17 CSDL hướng đối tượng|Object-oriented database · Persistent object · Method|CSDL hướng đối tượng lưu thực thể thành đối tượng bền vững với thuộc tính và phương thức. DBMS duy trì liên kết giữa các đối tượng. Cách này phù hợp ứng dụng hướng đối tượng và dữ liệu phức hợp.|Đối tượng video > Hình, tiếng, mô tả > Phương thức phát|Một đối tượng bài giảng có thể chứa tệp hình, âm thanh, mô tả và hành vi phát lại.
17|Persistent object trong CSDL hướng đối tượng có tính chất gì?|Tồn tại sau khi chương trình kết thúc|Chỉ sống trong một lệnh CPU|Luôn là một số nguyên|Không thể có thuộc tính|Dữ liệu đối tượng được lưu bền vững.
17|Quan hệ giữa các đối tượng được biểu diễn bằng gì trong mô hình bài học?|Liên kết do DBMS duy trì|Chỉ số dòng văn bản|Bit parity|Tần số lấy mẫu|Hệ quản trị theo dõi liên kết giữa các đối tượng.
18|Hành vi xử lý dữ liệu của đối tượng được đặt ở đâu?|Phương thức|Tên tệp|Địa chỉ đĩa|Khóa chia sẻ|Methods đóng gói hành vi cùng dữ liệu.
18|Ưu điểm khi lưu một phim theo mô hình hướng đối tượng là gì?|Gói hình, âm thanh và mô tả thành một đối tượng|Tự động giảm kích thước video sau khi lưu|Mỗi đối tượng bắt buộc chỉ có một thuộc tính|Không cần duy trì liên kết giữa các đối tượng|Dữ liệu đa phương tiện có nhiều thành phần liên quan.

#19 Giao dịch và truy cập đồng thời|Transaction · Log · Commit · Rollback · Locking|Giao dịch nhóm các bước phải thành công cùng nhau. Nhật ký bền vững hỗ trợ phục hồi. Commit xác nhận thay đổi, rollback hoàn tác. Truy cập xen kẽ có thể làm mất cập nhật hoặc tổng hợp sai. Khóa chia sẻ cho phép cùng đọc, khóa độc quyền dành cho thay đổi cần cách ly.|Bắt đầu > Thực hiện và ghi nhật ký > Kiểm tra > Commit hoặc rollback|Đăng ký lớp cần thêm tên và giảm chỗ trống. Nếu bước sau thất bại, hoàn tác cả hai để tránh lệch số lượng.
19|Nhóm thao tác cần thành công hoặc thất bại cùng nhau gọi là gì?|Giao dịch|Chỉ mục|Lược đồ|Phép chiếu|Transaction gom các bước thành một đơn vị xử lý.
19|Thành phần nào lưu bền vững hoạt động giao dịch để hỗ trợ phục hồi?|Transaction log|Thanh ghi CPU|Khóa chia sẻ|Bộ đệm màn hình|Nhật ký lưu thông tin để phục hồi khi có sự cố.
19|Sau khi mọi bước thành công, thao tác nào xác nhận giao dịch?|COMMIT|ROLLBACK|PROJECT|LOCK|Commit đánh dấu thay đổi được chấp nhận.
19|Đã trừ chỗ trống nhưng thêm sinh viên thất bại. Nên làm gì với giao dịch chưa xác nhận?|Rollback|Commit ngay|Bỏ nhật ký|Chỉ đọc lại bảng|Hoàn tác đưa dữ liệu về trước giao dịch lỗi.
20|Hai người cùng đọc giá trị 5 rồi mỗi người ghi 6 thay vì đạt 7. Đây là gì?|Mất cập nhật|Tổng hợp sai do đọc xen kẽ|Va chạm băm|Phân rã sai|Lần ghi sau không phản ánh lần tăng thứ nhất.
20|Báo cáo cộng một phần dữ liệu trước và phần khác sau khi chuyển khoản, làm lệch tổng. Lỗi nào xảy ra?|Tổng hợp sai|Mất cập nhật|Thừa cột|Xung đột băm|Báo cáo trộn các trạng thái tại những thời điểm khác nhau.
20|Loại khóa nào thường cho phép nhiều giao dịch cùng đọc?|Shared lock|Exclusive lock|Hash key|Primary key|Khóa chia sẻ tương thích với các lượt đọc khác.
20|Giao dịch cần sửa một bản ghi và ngăn giao dịch khác sửa đồng thời. Chọn khóa nào theo bài?|Exclusive lock|Shared lock|Khóa ngoại|Khóa sắp xếp|Khóa độc quyền bảo vệ thao tác thay đổi.

#22 Tổ chức tệp và riêng tư|Sequential file · Index · Hash function · Bucket · Collision|Tệp tuần tự đọc theo thứ tự đến EOF. Chỉ mục lưu cặp khóa và vị trí để tra nhanh. Băm tính số ngăn từ khóa, hai khóa khác nhau có thể vào cùng ngăn. Dữ liệu cá nhân khi ghép nhiều nguồn có thể tiết lộ thêm thông tin ngoài dự kiến.|Khóa bản ghi > Hàm băm > Ngăn lưu > So khớp khóa|Với 5 ngăn và hàm lấy dư cho 5, khóa 7 và 12 cùng vào ngăn 2. Đây là va chạm, cần xét khóa thật.
22|Đọc tệp tuần tự đến hết cần nhận biết dấu hiệu nào?|EOF|IP|SQL|MAC|End of file đánh dấu đã đến cuối tệp.
22|Tệp sinh viên đã sắp theo mã. Cần cập nhật điểm cho nhiều người trong một lượt đọc tuần tự. Nên tổ chức danh sách thay đổi thế nào?|Sắp theo mã sinh viên cùng thứ tự|Sắp theo điểm mới từ cao đến thấp|Sắp theo tên rồi đọc ngược tệp gốc|Giữ thứ tự ngẫu nhiên của các thay đổi|Hai danh sách theo cùng khóa có thể được duyệt song song để cập nhật theo lô.
23|Chỉ mục lưu các cặp (101, 8), (205, 3), (310, 9) theo dạng (khóa, vị trí). Cần đọc bản ghi có khóa 205 tại đâu?|Vị trí 3|Vị trí 2|Vị trí 205|Vị trí 8|205 là giá trị tìm kiếm. Thành phần thứ hai trong cặp chỉ nơi đọc bản ghi.
24|Hàm băm trong tổ chức tệp dùng khóa để tính gì?|Số ngăn lưu|Tên bảng|Số lượng cột|Điểm commit|Bucket là vùng lưu các bản ghi được ánh xạ tới đó.
26|Với h(k) = k mod 10, cặp khóa nào va chạm?|12 và 32|12 và 23|25 và 26|10 và 11|12 và 32 cùng dư 2 khi chia 10.
26|Bảng băm quá đầy, giải pháp giảm va chạm nào được bài nêu?|Tăng số ngăn và băm lại|Giảm số ngăn|Bỏ toàn bộ khóa|Đổi tên tệp|Rehash phân bố lại bản ghi trên nhiều ngăn hơn.
27|Rủi ro khi ghép nhiều nguồn dữ liệu cá nhân là gì?|Suy ra thông tin riêng tư mới|Luôn loại hết sai sót|Tự động có sự đồng ý|Mọi dữ liệu đều ẩn danh|Những mẩu dữ liệu rời có thể tiết lộ nhiều hơn khi liên kết.

#28 Hệ thống thông tin và nghiệp vụ|Information system · Business process · End-user · Business analyst|Dữ liệu là sự kiện thô. Thông tin là dữ liệu đã tổ chức để có ý nghĩa. Hệ thống thông tin thu thập, xử lý, lưu và phân phối thông tin để hỗ trợ quyết định. Quy trình nghiệp vụ phối hợp con người và hoạt động để tạo sản phẩm hoặc dịch vụ. Phát triển hệ thống cần hiểu người dùng cuối, phân tích, thiết kế, kiểm thử, triển khai và bảo trì.|Nhận đơn > Kiểm tra > Duyệt đơn > Chuẩn bị và giao hàng|Từng đơn hàng là dữ liệu. Số đơn trễ theo tuần là thông tin để người quản lý điều chỉnh nhân lực.
28|Mục đích tổ chức của hệ thống thông tin là gì?|Hỗ trợ ra quyết định và kiểm soát|Chỉ tăng số ổ đĩa|Chỉ lưu dữ liệu thô|Thay mọi quy trình bằng giấy|Thông tin được xử lý và phân phối để hỗ trợ điều hành.
30|Đâu là thông tin đã xử lý thay vì dữ liệu thô?|Tỷ lệ đạt của cả lớp là 85%|Một dòng điểm chưa tổng hợp|Một mã sinh viên vừa nhập|Một mẫu âm thanh thô|Tỷ lệ đã được tính và đặt trong ngữ cảnh lớp học.
31|Tập hoạt động phối hợp để tạo sản phẩm hoặc dịch vụ có giá trị gọi là gì?|Quy trình nghiệp vụ|Cấu trúc tệp|Bảng băm|Lược đồ con|Business process tổ chức công việc cùng các luồng thông tin và vật liệu.
32|Trong ví dụ hoàn tất đơn hàng, bước nào thuộc bộ phận kế toán theo sơ đồ?|Kiểm tra tín dụng|Đóng hàng|Vận chuyển sản phẩm|Lắp ráp sản phẩm|Bộ phận kế toán kiểm tra trước khi duyệt đơn.
33|Ai là người dùng cuối trong hệ thống bán hàng tại quầy?|Nhân viên thực hiện bán hàng trên hệ thống|Nhà sản xuất CPU|Đơn vị kéo cáp|Người viết trình biên dịch|End-user thực hiện nhiệm vụ của quy trình nghiệp vụ.
34|Sau khi triển khai, việc sửa lỗi và thích ứng quy trình mới thuộc giai đoạn nào?|Bảo trì|Thu thập yêu cầu ban đầu|Thiết kế sơ bộ|Phân tích lần đầu|Bảo trì tiếp tục sau khi hệ thống đi vào sử dụng.
40|Vai trò nào tập trung làm rõ yêu cầu nghiệp vụ trong dự án HTTT?|Business Analyst|Database Admin|Tester|Developer|Chuyên viên phân tích nghiệp vụ tìm hiểu nhu cầu và quy trình.
`);
