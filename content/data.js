addTopic('data', 'Hệ đếm và lưu trữ dữ liệu', 'NMCNTT-3-NumeralSystems and DataStorage.pdf', `
#5 Bit và cổng logic|Binary digit · Gates · Boolean · Hexadecimal|Bit nhận 0 hoặc 1, có thể biểu diễn bằng hai miền điện áp. AND cần cả hai đúng, OR cần ít nhất một, XOR cần hai đầu vào khác nhau. NOT đảo bit. Mỗi chữ số hệ 16 (0–9, A–F) thay đúng 4 bit.|10100011 > 1010 và 0011 > A và 3 > A3|Với a = 1, b = 0, c = 1 thì (a XOR b) AND c cho 1 vì hai bit đầu khác nhau và c bật.
5|Một thanh ghi 3 bit có thể giữ bao nhiêu mẫu bit phân biệt?|8|3|6|7|Bit (binary digit) là đơn vị nhị phân nhỏ nhất. Mỗi vị trí có hai lựa chọn, nên ba bit tạo 2³ = 8 mẫu.
8|Cổng hai đầu vào nào cho 1 khi đúng một đầu vào bằng 1?|XOR|OR|AND|NOR|XOR cho 0 nếu cả hai đầu vào giống nhau.
10|NOT (1 AND 0) bằng bao nhiêu?|1|0|10₂|Không xác định|AND cho 0, đảo lại thành 1.
13|Bộ (a,b,c) nào làm (a XOR b) AND c bằng 1?|(0,1,1)|(1,1,1)|(1,0,0)|(0,0,1)|Hai bit đầu phải khác nhau và bit cuối phải bằng 1.
14|Một chuỗi 24 bit viết đủ theo hệ thập lục phân cần mấy ký số?|6|3|8|12|Mỗi ký số hex thay 4 bit nên lấy 24 chia 4.
15|Mã hex 5F tương ứng chuỗi bit nào?|01011111|10101111|01011110|11110101|5 là 0101, F là 1111, ghép theo thứ tự.

#19 Bộ nhớ chính|Main memory · Cell · Address · RAM|Mỗi ô nhớ có địa chỉ riêng, thường bắt đầu từ 0. RAM cho phép truy cập trực tiếp từng ô, DRAM cần nguồn và làm tươi. Bit trái cùng có trọng số lớn nhất (MSB), phải cùng nhỏ nhất (LSB). Theo quy ước nhị phân của bài, mỗi bậc dung lượng gấp 1024 lần bậc dưới.|n bit địa chỉ > 2ⁿ ô > Nhân số byte mỗi ô|10 bit địa chỉ và mỗi ô 1 byte cho 1024 byte, tức 1 KiB (slide ghi 1 KB).
19|Volatile memory cần điều kiện gì để giữ dữ liệu?|Được cấp điện|Có đĩa quang|Kết nối mạng|Có mã ASCII|Bộ nhớ khả biến mất nội dung khi ngắt nguồn.
20|Trong 10010110, MSB và LSB lần lượt là gì?|1 và 0|0 và 1|1 và 1|0 và 0|Đọc bit ngoài cùng trái rồi ngoài cùng phải.
21|256 ô nhớ đánh số liên tiếp từ 0 có địa chỉ cuối là gì?|255|256|254|257|Địa chỉ cuối bằng tổng số ô trừ 1.
22|Truy cập ngẫu nhiên của RAM nghĩa là gì?|Có thể chọn trực tiếp ô bất kỳ|Máy chọn ô bằng xác suất|Phải đọc từ ô đầu|Dữ liệu luôn giữ khi tắt máy|Không cần duyệt tuần tự các ô trước địa chỉ đích.
23|12 bit địa chỉ, mỗi ô 1 byte, cho dung lượng tối đa nào?|4096 byte|2048 byte|12 byte|8192 byte|Có 2¹² mẫu địa chỉ phân biệt.
24|Theo quy ước 1 KB = 1024 byte, 2 MB bằng bao nhiêu byte?|2 097 152|2 000 000|2048|1 048 576|Nhân 2 với 1024 hai lần.

#26 Văn bản, hình ảnh và âm thanh|ASCII · Unicode · UTF-8 · Bitmap · Vector · Sampling|Bảng mã ánh xạ ký tự thành số, font quyết định hình dáng. ASCII gốc có 128 mã. Unicode hỗ trợ nhiều hệ chữ, UTF-8 dùng 1–4 byte mỗi giá trị vô hướng. Bitmap là lưới điểm ảnh, vector mô tả hình học. Âm thanh số lưu biên độ lấy mẫu đều theo thời gian.|Số mẫu mỗi giây > Nhân thời lượng > Nhân số kênh > Nhân số bit mỗi mẫu|Âm thanh 8 kHz, 8 bit, một kênh dài 2 giây cần 8000 × 2 × 1 × 8 = 128000 bit, tức 16000 byte trước nén.
29|ASCII gốc dùng mấy bit cho mỗi mã?|7|8|16|32|2⁷ cho 128 mã, khác với bản mở rộng 8 bit.
30|Ký tự chữ số '0' có mã ASCII thập phân nào?|48|0|32|65|Mã số 0 là NUL, còn ký tự in được '0' bắt đầu tại 48.
32|Để lưu đồng thời tiếng Việt và tiếng Nhật nên dùng tập ký tự nào?|Unicode|ASCII 7 bit|BCD|Chỉ 128 mã mở rộng|Unicode bao phủ nhiều hệ chữ trong một không gian mã.
33|Một giá trị vô hướng Unicode được mã hóa UTF-8 cần bao nhiêu byte?|1 đến 4|Luôn 1|Luôn 2|4 đến 8|UTF-8 có độ dài thay đổi theo giá trị cần mã hóa.
35|Đổi kiểu hiển thị chữ mà không đổi mã ký tự là thay gì?|Font|Bảng mã ASCII|Tần số lấy mẫu|Địa chỉ ký tự Unicode|Phông chữ cung cấp hình dạng hiển thị cho ký tự.
37|Định dạng biểu diễn nào phù hợp để phóng to logo mà vẫn giữ nét?|Vector|Bitmap ít điểm ảnh|Âm thanh PCM|Văn bản ASCII thuần|Đường hình học có thể được vẽ lại ở kích thước mới.
37|Ảnh RGB 100 × 50 pixel, 8 bit mỗi kênh, không nén và bỏ qua phần phụ cần bao nhiêu byte?|15 000|5000|40 000|120 000|Mỗi điểm có ba kênh, tổng cộng 5000 × 3 byte.
38|Tần số lấy mẫu 8 kHz nghĩa là gì?|8000 mẫu mỗi giây mỗi kênh|8 bit mỗi mẫu|8000 byte mỗi mẫu|8 kênh âm thanh|Hz đếm số lần lấy mẫu trong một giây.
39|Một giây stereo 44 100 Hz, 16 bit mỗi mẫu mỗi kênh, không nén cần bao nhiêu byte?|176 400|88 200|44 100|1 411 200|Hai kênh nhân 44100 mẫu nhân 2 byte.

#41 Chuyển hệ và cộng nhị phân|Binary system · Radix point|Trọng số tăng gấp đôi khi đi từ phải sang trái. Sau dấu chấm là 1/2, 1/4, 1/8… Đổi phần nguyên thập phân sang nhị phân bằng chia 2 lấy dư, đọc ngược. Với phần lẻ, nhân 2 và lấy lần lượt phần nguyên.|13 chia 2 dư 1 > 6 dư 0 > 3 dư 1 > 1 dư 1 > Đọc ngược 1101|101.01₂ bằng 4 + 1 + 1/4 = 5,25. Khi cộng, 1 + 1 ghi 0 nhớ 1.
42|100101₂ có giá trị thập phân nào?|37|35|41|25|Các bit 1 mang trọng số 32, 4 và 1.
44|1011₂ + 0110₂ bằng bao nhiêu?|10001₂|1111₂|1101₂|10101₂|11 + 6 = 17, tức 16 + 1.
45|Bit thứ ba bên phải dấu chấm nhị phân có trọng số nào?|1/8|1/3|1/4|8|Trọng số tại vị trí này là 2⁻³.
46|27₁₀ viết ở hệ hai là gì?|11011₂|10111₂|11100₂|11001₂|27 = 16 + 8 + 2 + 1.
47|110.011₂ bằng bao nhiêu trong hệ mười?|6,375|6,75|6,25|6,125|Cộng 4 + 2 + 1/4 + 1/8.
49|21,125 viết ở hệ hai là gì?|10101.001₂|10101.1₂|10110.001₂|10101.01₂|21 là 10101 và 0,125 là 1/8.

#51 Số nguyên có dấu và không dấu|Unsigned · Signed · Two’s complement · Excess|Với n bit, không dấu chứa 0 đến 2ⁿ − 1. Bù hai chứa −2ⁿ⁻¹ đến 2ⁿ⁻¹ − 1. Đổi dấu bằng đảo các bit rồi cộng 1 trong cùng độ rộng. Mã lệch (excess) lưu giá trị cộng độ lệch quy ước.|+6 là 0110 > Đảo thành 1001 > Cộng 1 > −6 là 1010|1111 có thể là 15 không dấu, −1 theo bù hai hoặc 7 theo mã lệch 8. Luôn đọc đúng quy ước.
51|Giá trị lớn nhất của số nguyên không dấu 8 bit là gì?|255|256|127|128|11111111₂ bằng 2⁸ − 1.
53|Bù một của 00110101 là gì?|11001010|11001011|10110101|00110110|Chỉ đảo từng bit, chưa cộng 1.
55|Biểu diễn −6 theo bù hai 4 bit là gì?|1010|1001|1110|0110|Đảo 0110 thành 1001 rồi cộng 1.
57|Cộng 0111 và 0001 trong bù hai 4 bit gây ra gì?|Tràn số có dấu|Kết quả hợp lệ +8|Kết quả 0|Thiếu độ chính xác phần lẻ|7 + 1 vượt mức +7, mẫu 1000 lại biểu diễn −8.
58|11100 trong bù hai 5 bit tương ứng số nào?|−4|28|−3|−12|Đọc không dấu được 28 rồi trừ 32 vì bit dấu bật.
59|−17 theo bù hai 8 bit là gì?|11101111|11101110|10010001|00010001|256 − 17 = 239, tức EF ở hệ 16.

61|Miền số bù hai 6 bit là gì?|−32 đến 31|−31 đến 31|0 đến 63|−64 đến 63|Có 32 số âm và 32 số không âm.
62|Tối thiểu bao nhiêu bit không dấu để chứa giá trị 256?|9|8|7|16|8 bit dừng ở 255, bit thứ chín mang trọng số 256.
63|Mã lệch 8 dùng 4 bit biểu diễn −3 ra sao?|0101|1011|1101|0011|Cộng độ lệch 8 vào −3 được 5.
#67 Dấu phẩy động|Floating point · IEEE 754 · Overflow · Underflow|Số chuẩn hóa có dạng (−1)ˢ × 1.F₂ × 2^(E − bias). Single dùng 1 bit dấu, 8 bit mũ, 23 bit phần lẻ và bias 127. Double dùng 1, 11, 52 và bias 1023. Vượt biên lớn gây tràn, trị tuyệt đối quá gần 0 có thể gây hụt dưới.|Đọc dấu S > Trừ bias khỏi E > Khôi phục 1.F > Nhân lũy thừa 2|S = 0, E = 128, F bắt đầu 11 rồi toàn 0. Ta được 1,75 × 2¹ = 3,5.
36|Hiện tượng kết quả khác 0 có độ lớn quá nhỏ, gây mất độ chính xác gần 0 gọi là gì?|Underflow|Overflow|Parity|Sampling|Hụt dưới xảy ra ở đầu rất gần 0 của miền biểu diễn.
69|IEEE 754 single chia ba trường dấu, mũ, phần lẻ ra sao?|1, 8, 23|1, 11, 20|1, 7, 24|1, 11, 52|Tổng 32 bit với 8 bit dành cho mã mũ.
70|Single chuẩn hóa có trường mũ E = 130. Số mũ thực là bao nhiêu?|3|2|−3|130|Lấy 130 trừ độ lệch 127.
71|Single có S = 0, E = 128 và F = 110…0 cho giá trị nào?|3,5|1,75|1,5|−3,5|1.11₂ bằng 1,75 rồi nhân 2¹.
72|Single có S = 1, E = 126 và F = 100…0 cho giá trị nào?|−0,75|−1,5|0,75|−0,5|Dấu âm, phần trị 1,5 và số mũ −1.
73|Độ lệch số mũ của double chuẩn hóa là gì?|1023|127|1024|2047|Với trường mũ 11 bit, bias bằng 2¹⁰ − 1.

#76 Phát hiện và sửa lỗi|Parity bit · Checkbyte · Hamming distance|Bit kiểm tra chẵn hoặc lẻ ràng buộc tổng số bit 1. Một bit kiểm tra phát hiện được số lẻ lần đảo bit. Checkbyte gom nhiều bit kiểm tra cho các nhóm vị trí. Khoảng cách Hamming đếm vị trí khác nhau, giúp chọn từ mã gần nhất.|Nhận chuỗi > So từng bit với từ mã > Đếm sai khác > Chọn khoảng cách nhỏ nhất nếu duy nhất|Nhận 101, bộ mã chỉ có 000 và 111. Khoảng cách là 2 và 1 nên chọn 111 khi giả sử tối đa một lỗi.
78|Thêm bit nào vào 10110 để có parity chẵn?|1|0|10|11|Đã có ba bit 1 nên cần thêm một bit 1 để tổng thành bốn.
79|Checkbyte trong bài gồm những gì?|Nhiều bit parity|Một ký tự Unicode bắt buộc|Một địa chỉ đĩa|Một bit dấu|Các bit kiểm tra có thể phụ trách các nhóm vị trí khác nhau.
80|Khoảng cách Hamming giữa 10101100 và 01100100 là bao nhiêu?|3|2|4|5|Hai mẫu khác ở vị trí 1, 2 và 5 tính từ trái.
82|Nhận 0111, từ mã nào gần nhất theo Hamming?|0110|0000|1001|1100|0110 chỉ khác bit cuối, các mẫu khác lệch nhiều hơn.

#86 Lưu trữ khối lượng lớn|Mass storage · Track · Sector · Seek time · Latency|Đĩa từ có các rãnh chia thành sector. Thời gian đọc gồm di chuyển đầu đọc, chờ đĩa quay và truyền dữ liệu. Băng từ hợp truy cập tuần tự, CD dùng quang học, thẻ SD dùng flash.|Tìm rãnh > Chờ sector > Truyền dữ liệu|7200 vòng/phút là 120 vòng/giây. Một vòng mất 8,33 ms, nửa vòng khoảng 4,17 ms. Nếu có 64 sector bằng nhau thì một sector chỉ mất khoảng 0,13 ms, slide cuối tính nhầm.
87|Thẻ SD thuộc nhóm công nghệ nào?|Flash|Băng từ|Quang học|Đĩa từ|SD dùng bộ nhớ bán dẫn không mất dữ liệu khi tắt nguồn.
90|Thời gian đưa đầu đọc đến đúng rãnh gọi là gì?|Seek time|Rotational latency|Transfer time|Sampling time|Seek đo chuyển động đến rãnh, chưa tính chờ sector.
92|Đĩa 7200 vòng/phút có độ trễ quay trung bình xấp xỉ bao nhiêu?|4,17 ms|8,33 ms|0,13 ms|16,67 ms|Thời gian chờ trung bình là nửa vòng khi vị trí ngẫu nhiên.
93|Một vòng mất 8,33 ms và có 64 sector đều nhau. Truyền một sector mất khoảng bao lâu?|0,13 ms|4,17 ms|8,33 ms|64 ms|8,33 chia 64 xấp xỉ 0,13 ms. Con số 4,17 ms trên slide là độ trễ trung bình, không phải thời gian truyền.
`);
