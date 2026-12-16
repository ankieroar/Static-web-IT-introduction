addTopic('cpu', 'Kiến trúc máy và xử lý dữ liệu', 'NMCNTT-4-Data-Manipulation_pncuong.pdf', `
#4 Kiến trúc máy tính|Processor · Bus · Register · ALU · Control unit|Bo mạch chủ chứa các đường bus để nối CPU, bộ nhớ và thiết bị. Thanh ghi nằm trong CPU, rất nhanh và nhỏ. Cache lưu bản sao dữ liệu hay dùng để giảm truy cập RAM. CU điều phối theo nhịp đồng hồ, ALU thực hiện phép tính.|Bộ nhớ chính > Bus > Thanh ghi > ALU > Thanh ghi kết quả|Cộng hai số trong RAM cần nạp chúng vào thanh ghi, cộng rồi lưu kết quả về RAM.
5|Đường truyền kết nối CPU với bộ nhớ chính là gì?|Bus|Cache|ALU|BIOS|Bus mang tín hiệu giữa các khối.
8|Bus dữ liệu rộng 64 bit chuyển được bao nhiêu byte mỗi lần truyền đủ độ rộng?|8|16|64|4|64 bit chia 8 bằng 8 byte.
8|Xung nhịp CPU 3 GHz tương ứng điều gì?|3 tỷ chu kỳ mỗi giây|3 tỷ lệnh mỗi chu kỳ|3 triệu chu kỳ mỗi giây|3 tỷ byte bộ nhớ|Hz đo chu kỳ mỗi giây, số lệnh còn tùy kiến trúc.
9|Bộ xử lý hexa-core có bao nhiêu lõi?|6|4|8|10|Hexa chỉ sáu lõi trên chip.
11|Điểm nào phân biệt thanh ghi R0 với một ô RAM thông thường?|Được chỉ định bằng tên thanh ghi|Luôn có địa chỉ RAM bằng 0|Chậm hơn RAM|Lưu vĩnh viễn khi tắt nguồn|R0 là định danh trong CPU, không phải địa chỉ ô nhớ 0.
13|Khối nào giải mã lệnh và phát tín hiệu điều khiển?|CU|ALU|RAM|Cache|Control unit tổ chức luồng dữ liệu và thời điểm thực hiện.

#15 Ngôn ngữ máy|Stored program · RISC · CISC · Opcode · Operand|Chương trình được mã hóa thành các mẫu bit trong bộ nhớ. RISC ưu tiên tập lệnh đơn giản, CISC có nhiều lệnh phức tạp. Mã thao tác chỉ việc cần làm, toán hạng chỉ dữ liệu, thanh ghi hay địa chỉ. Ba nhóm lệnh là truyền dữ liệu, tính toán và điều khiển.|Lệnh 35A7 > Opcode 3 > Thanh ghi 5 > Địa chỉ A7|Lệnh STORE 35A7 chép giá trị thanh ghi 5 đến ô A7. Mỗi ký số hex chiếm 4 bit.
15|Lợi ích của chương trình lưu trong bộ nhớ là gì?|Có thể đổi chương trình bằng cách đổi các mẫu bit|Không cần CPU|Mọi lệnh chạy cùng lúc|Không cần bộ nhớ chính|CPU có thể đọc một dãy lệnh mới mà không đổi phần cứng.
16|Ngôn ngữ máy của một CPU gồm những gì?|Tập lệnh mà CPU nhận biết|Tất cả ngôn ngữ bậc cao|Tên các tệp trong máy|Các địa chỉ của RAM|Mỗi lệnh máy là mẫu bit có ý nghĩa với bộ xử lý.
17|Kiến trúc nào hướng tới tập lệnh gọn và đơn giản như ARM trong bài?|RISC|CISC|DMA|MIMD|RISC chú trọng các thao tác đơn giản, hiệu quả.
17|CISC trong bài được mô tả bằng đặc điểm nào?|Có nhiều lệnh mạnh và phức tạp|Không có phép số học|Chỉ xử lý một bit|Không dùng mã lệnh|CISC cho phép một lệnh diễn tả thao tác phức tạp.
18|Lệnh nhảy có điều kiện thuộc nhóm nào?|Điều khiển|Truyền dữ liệu|Số học|Logic trên bit|Lệnh nhảy quyết định lệnh sẽ chạy kế tiếp.
21|Trường nào quyết định cách hiểu phần toán hạng?|Opcode|Địa chỉ IP|Bộ đếm giờ|Bit parity|Mã thao tác quy định các bit sau là giá trị, địa chỉ hay thanh ghi.
22|Lệnh dài bốn ký số hex trong máy giả lập chiếm mấy byte?|2|4|8|16|4 × 4 bit = 16 bit = 2 byte.

#24 Đọc và viết mã lệnh|LOAD · STORE · MOVE · ADD · ROTATE · JUMP · HALT|Trong máy ví dụ, 1RXY lấy nội dung ô XY, 2RXY lấy chính giá trị XY, 3RXY ghi R ra XY. 40RS chép R sang S. Với dạng kRST, k từ 5 đến 9 lần lượt là cộng bù hai, cộng thực, OR, AND, XOR. R nhận kết quả. AR0X xoay phải X bit. BRXY nhảy tới XY nếu R bằng R0. C000 dừng.|2103 nạp 3 > 2204 nạp 4 > 5312 cộng > 33A0 lưu 7|Nếu ô AB chứa 19 thì 15AB nạp 19 vào R5, trong khi 25AB nạp giá trị AB. Các số ở đây viết theo hệ 16.
26|Ô A3 chứa 2F. Sau lệnh 14A3, R4 chứa gì?|2F|A3|14|04|Opcode 1 dùng A3 làm địa chỉ để đọc.
32|25AB khác 15AB ở điểm nào?|Nạp hằng AB thay vì đọc ô AB|Ghi ra ô AB|Dùng R2 thay R5|Cộng thêm AB|Opcode 2 là nạp trực tiếp giá trị.
23|Lệnh 35A7 làm gì?|Chép R5 vào ô A7|Chép ô A7 vào R5|Nạp A7 vào R5|Chép R7 vào ô 5A|3 là STORE, 5 chỉ nguồn, A7 chỉ đích.
31|Sau 40F4, thanh ghi nào nhận dữ liệu từ RF?|R4|R0|RF|RA|40RS chép từ R sang S.
27|5726 cộng hai thanh ghi nào và lưu vào đâu?|R2 và R6 vào R7|R7 và R2 vào R6|R5 và R7 vào R2|R7 và R6 vào R2|Opcode 5 cộng bù hai, ký số sau opcode chỉ đích.
27|634E diễn giải hai toán hạng theo kiểu nào?|Dấu phẩy động|Số nguyên bù hai|Ký tự ASCII|Địa chỉ cổng|Opcode 6 chọn phép cộng số thực của máy ví dụ.
28|Lệnh nào OR nội dung RB và R4 vào RC?|7CB4|8CB4|7B4C|9CB4|7 là OR, C là đích, B và 4 là nguồn.
34|Mã nào AND thanh ghi A với thanh ghi 5 và ghi vào R0?|80A5|8A50|70A5|90A5|Opcode 8 là AND, ký số thứ hai chọn R0.
34|Xoay phải R5 ba bit dùng lệnh nào?|A503|A305|A530|3503|Dạng AR0X đặt R = 5 và X = 3.
29|Nếu R4 bằng R0, thực hiện B43C sẽ đặt PC bằng gì?|3C|04|B4|00|Nhánh được lấy vì điều kiện so sánh đúng.
29|C000 có tác dụng gì?|Dừng thực thi|Xóa bộ nhớ|Nhảy đến 00|Nạp 0 vào R0|Opcode C là HALT trong tập lệnh minh họa.

#36 Chu kỳ máy|Program counter · Instruction register · Fetch · Decode · Execute|PC giữ địa chỉ lệnh kế tiếp. CPU lấy lệnh vào IR, tăng PC theo độ dài lệnh, giải mã rồi thực hiện. Lệnh nhảy có thể thay PC đã tăng.|PC trỏ A0 > Lấy hai byte vào IR > PC thành A2 > Giải mã > Thực thi|Tại A0 và A1 có 15 và 6C. IR nhận 156C, CPU sẽ lấy dữ liệu ở ô 6C vào R5.
36|Thanh ghi nào lưu địa chỉ lệnh tiếp theo?|PC|IR|ALU|Bus|Program counter trỏ nơi lấy lệnh.
36|IR chứa gì sau khi CPU lấy lệnh?|Mã lệnh hiện tại cùng toán hạng|Địa chỉ lệnh kế tiếp|Tất cả chương trình|Số chu kỳ còn lại|Instruction register giữ lệnh để giải mã.
37|Thứ tự chuẩn của chu kỳ máy là gì?|Fetch, Decode, Execute|Decode, Execute, Fetch|Fetch, Execute, Decode|Execute, Decode, Fetch|Phải lấy lệnh trước khi giải mã và thực hiện.
41|Máy đánh địa chỉ theo byte, PC = A0 hex. Sau khi lấy một lệnh 16 bit, PC tạm tăng đến đâu?|A2|A1|A4|B0|Một lệnh chiếm hai ô nhớ liên tiếp.

#43 Mặt nạ và dịch bit|Masking · AND · OR · XOR · Shift · Rotate|AND với 0 để xóa, OR với 1 để bật, XOR với 1 để đảo. Dịch logic chèn 0, dịch phải số học thường lặp bit dấu. Xoay vòng đưa bit rơi ở đầu này về đầu kia.|10101100 > AND 00001111 > 00001100|Để giữ bốn bit thấp, dùng mặt nạ 0F. Muốn đảo cả byte thì XOR với FF.
44|Phép nào xóa 4 bit cao và giữ 4 bit thấp của một byte?|AND 00001111|OR 00001111|AND 11110000|XOR 11110000|AND với 0 xóa, với 1 giữ nguyên.
45|Xoay vòng phải 10000011 một bit cho kết quả nào?|11000001|01000001|00000111|10000001|Bit 1 ngoài cùng bên phải quay về đầu trái.
46|Dịch logic phải 10000011 một bit cho kết quả nào?|01000001|11000001|00000110|10000011|Bỏ bit cuối và chèn 0 vào đầu trái.
47|Với chữ cái ASCII thường trong một byte, phép nào đổi thành chữ hoa?|AND 11011111|OR 00100000|AND 00100000|XOR 10000000|Xóa bit trọng số 32, chẳng hạn 97 thành 65.
49|Muốn đặt cả bốn bit cao thành 1 và giữ phần còn lại, dùng gì?|OR 11110000|AND 11110000|XOR 11110000|OR 00001111|OR với 1 ép bật, với 0 giữ nguyên.
49|Chỉ đảo bit cao nhất của một byte bằng cách nào?|XOR 10000000|OR 10000000|AND 01111111|XOR 01111111|XOR chỉ đảo các vị trí mặt nạ bằng 1.
50|Pixel RGB 24 bit theo thứ tự R, G, B. Mặt nạ AND hex nào loại kênh xanh lá?|FF00FF|00FFFF|FFFF00|00FF00|Byte giữa là G nên đặt 00 và giữ hai byte biên.
51|Phép nào cho kết quả 0 khi và chỉ khi đầu vào là 10000001?|XOR 10000001|AND 10000001|OR 10000001|XOR 01111110|XOR hai chuỗi bằng nhau cho toàn bit 0.

#53 Giao tiếp thiết bị|Controller · Port · Memory-mapped I/O · DMA · Handshaking · Bandwidth|Controller trung gian giữa bus và thiết bị, còn port là điểm kết nối. I/O ánh xạ bộ nhớ dùng địa chỉ để giao tiếp với thiết bị. DMA cho phép bộ điều khiển truy cập RAM trực tiếp. Handshaking phối hợp lúc truyền. Nối tiếp truyền từng bit, song song truyền nhiều bit qua nhiều đường.|CPU ghi địa chỉ B5 > Bộ điều khiển > Máy in|500000 ký tự, mỗi ký tự 16 bit, cần 8 triệu bit. Chia cho 54 triệu bit/giây được khoảng 0,148 giây nếu bỏ qua chi phí phụ.
53|Thành phần trung gian xử lý giao tiếp giữa máy và thiết bị là gì?|Controller|Thanh ghi PC|ALU|Trình biên dịch|Bộ điều khiển xử lý đặc thù giao tiếp thiết bị.
56|Cơ chế nào cho phép controller đọc ghi trực tiếp bộ nhớ chính qua bus?|DMA|RISC|SIMD|PnP|Direct Memory Access giảm nhu cầu CPU chép từng đơn vị dữ liệu.
56|CPU đã nhanh gấp đôi nhưng chương trình vẫn phải chờ bus chuyển dữ liệu giữa RAM và CPU. Đây là gì?|Nút thắt Von Neumann|Thiếu bit phần mũ|Lỗi giải mã lệnh nhảy|Xung đột tên thanh ghi|Tốc độ trao đổi với bộ nhớ giới hạn hiệu năng dù bộ xử lý nhanh hơn.
56|Handshaking phục vụ mục đích gì?|Phối hợp thời điểm truyền nhận|Tự tăng độ rộng của đường bus|Chuyển lệnh thành địa chỉ nhớ|Chọn phép logic cho bộ điều khiển|Hai bên trao đổi tín hiệu để phối hợp khi sẵn sàng.
57|Truyền từng bit kế tiếp trên một đường gọi là gì?|Nối tiếp|Song song|Đa lõi|Đường ống|Serial truyền theo thứ tự thời gian trên đường truyền.
59|Cổng máy in ánh xạ tại B5. Lệnh nào gửi nội dung R7 đến đó?|37B5|17B5|27B5|B7B5|Ghi vào địa chỉ cổng dùng STORE với nguồn R7.
61|Truyền 8 triệu bit qua đường 54 Mbps lý tưởng mất khoảng bao lâu?|0,148 giây|1,185 giây|6,75 giây|148 giây|Thời gian bằng số bit chia tốc độ bit mỗi giây.

#64 Các chuẩn kết nối|USB · FireWire · VGA · DVI · HDMI|USB 2.0 có tốc độ danh định 480 Mbps, hỗ trợ cắm nóng và tự nhận thiết bị. FireWire là IEEE 1394. VGA mang hình tương tự, DVI hỗ trợ hình số, HDMI mang cả hình và tiếng số.|Máy tính > Cáp HDMI > Màn hình và loa|Có thể cắm chuột USB khi máy đang bật. Việc hệ thống tự nhận ra chuột là Plug and Play.
65|Hot swapping của USB nghĩa là gì?|Cắm hoặc tháo khi máy vẫn bật|Luôn tự sửa lỗi tệp|Tăng điện áp bus|Tự nén dữ liệu|Cắm nóng không yêu cầu tắt máy, vẫn cần tháo ổ lưu trữ an toàn.
66|IEEE 1394 còn được gọi là gì?|FireWire|USB 2.0|HDMI|VGA|FireWire là chuẩn bus nối tiếp tốc độ cao được nêu trong bài.
67|Cổng nào truyền tín hiệu hình ảnh tương tự tới màn hình CRT?|VGA|HDMI|DVI-D|USB 2.0 tiêu chuẩn|VGA dùng video analog.
68|Kết nối nào được thiết kế để truyền cả hình và tiếng số đến TV?|HDMI|VGA|DVI-D chỉ hình|Cổng âm thanh analog|HDMI tích hợp âm thanh với hình ảnh số.

#71 Tăng thông lượng xử lý|Pipelining · SISD · SIMD · MIMD|Đường ống chồng lấp các giai đoạn của nhiều lệnh. Xử lý song song dùng nhiều đơn vị xử lý. SISD có một luồng lệnh và một luồng dữ liệu, SIMD cùng lệnh trên nhiều dữ liệu, MIMD nhiều luồng lệnh và dữ liệu.|Lệnh 1 thực thi > Cùng lúc lệnh 2 giải mã > Cùng lúc lệnh 3 được lấy|Tăng độ sáng hàng loạt điểm ảnh bằng cùng phép cộng minh họa SIMD. Các lõi chạy các chương trình khác nhau trên dữ liệu riêng minh họa MIMD.
71|Cùng một phép tính trên nhiều phần tử dữ liệu đồng thời thuộc loại nào?|SIMD|SISD|MIMD|CISC|Single Instruction Multiple Data dùng chung luồng lệnh.
71|Các bộ xử lý chạy các luồng lệnh khác nhau trên dữ liệu khác nhau thuộc loại nào?|MIMD|SIMD|SISD|DMA|Multiple Instruction Multiple Data có nhiều luồng ở cả hai phía.
72|Một pipeline có 3 tầng, mỗi tầng 1 nhịp. Không có xung đột, xử lý 4 lệnh liên tiếp từ lúc rỗng mất bao nhiêu nhịp?|6|4|12|7|Pipelining chồng lấp các bước của nhiều lệnh. Lệnh đầu mất 3 nhịp, mỗi lệnh sau hoàn thành cách nhau một nhịp nên tổng là 3 + 3.
`);
