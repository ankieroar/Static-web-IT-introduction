addTopic('network', 'Mạng máy tính và Internet', 'NMCNTT-Computer Network.pdf', `
#4 Phạm vi và địa chỉ mạng|PAN · LAN · CAN · MAN · WAN · Node · NIC|Mạng nối các thiết bị để chia sẻ dữ liệu và tài nguyên. Mỗi thiết bị là một nút. Giao diện mạng NIC cung cấp kết nối, MAC là địa chỉ tầng liên kết còn IP là địa chỉ logic. Có thể phân loại theo phạm vi, quyền sở hữu hoặc cách bố trí kết nối.|Cá nhân PAN > Cục bộ LAN > Khuôn viên CAN > Đô thị MAN > Diện rộng WAN|Tai nghe nối điện thoại thuộc PAN. Phòng máy có LAN riêng. Nối các LAN trong khuôn viên trường tạo CAN.
5|Mạng trải rộng trong phạm vi một đô thị thường gọi là gì?|MAN|PAN|CAN|LAN|Metropolitan Area Network bao phủ khu vực thành phố.
6|Mạng nối văn phòng ở nhiều quốc gia thuộc loại nào theo phạm vi?|WAN|LAN|PAN|CAN|WAN dùng đường truyền khoảng cách xa.
7|Nhiều LAN nối với nhau trong một khuôn viên đại học tạo thành gì?|CAN|PAN|MAN|Một NIC|Campus Area Network liên kết các mạng trong khuôn viên.
7|Mạng thiết bị cá nhân quanh một người được gọi là gì?|PAN|MAN|WAN|CAN|Personal Area Network có phạm vi gần người dùng.
8|Thành phần nào cung cấp giao diện để máy tính kết nối mạng?|NIC|ALU|ROM|GPU|Network Interface Card có thể là card hoặc bộ chuyển đổi mạng.
8|Địa chỉ nào thường được gọi là địa chỉ vật lý của giao diện Ethernet?|MAC|IP|URL|Tên miền|MAC nhận diện giao diện ở tầng liên kết.

#12 Thiết bị kết nối|Repeater · Bridge · Hub · Switch · Router · Access point|Repeater tái tạo tín hiệu. Bridge nối các đoạn mạng tương thích. Hub phát ra các cổng khác, switch lọc và chuyển khung theo địa chỉ MAC. Router chuyển gói giữa các mạng IP. Điểm truy cập nối thiết bị vô tuyến với mạng có dây. Server cung cấp tài nguyên, quản trị viên duy trì hoạt động.|Laptop > Điểm truy cập > Switch > Router > Internet|In qua mạng nội bộ có thể chỉ cần switch. Truy cập một mạng IP khác thường phải qua router.
12|Muốn tái tạo tín hiệu để mở rộng một đường mạng, dùng thiết bị nào?|Repeater|File server|NIC|Máy in|Bộ lặp tái tạo tín hiệu trên đường truyền.
12|Thiết bị nào theo định nghĩa trong bài nối hai đoạn LAN tương thích ở tầng liên kết?|Bridge|Router|Modem quay số|DNS server|Cầu nối chuyển khung giữa hai đoạn mạng.
13|Khi đã biết cổng đích của khung unicast, switch khác hub thế nào?|Chỉ chuyển tới cổng đích phù hợp|Luôn gửi ra mọi cổng còn lại|Dịch tên miền|Cấp tên tệp mới|Switch học địa chỉ MAC để lọc lưu lượng.
14|Thiết bị nào chọn đường chuyển gói giữa các mạng IP khác nhau?|Router|Hub|Repeater|Card âm thanh|Bộ định tuyến kết nối các mạng và quyết định chặng tiếp.
16|Thiết bị nào nối máy Wi-Fi vào LAN có dây qua sóng vô tuyến?|Access point|Bộ lặp cáp thụ động|File server|Bộ chia USB|Điểm truy cập trao đổi khung với các máy không dây.
17|Để lưu và quản lý tệp dùng chung tập trung, nên dùng gì?|File server|Hub|Repeater|Bridge|Máy chủ tệp cung cấp tài nguyên cho nhiều máy khách.

#21 Mạng cục bộ và truy nhập đường truyền|Topology · Ethernet · Wi-Fi · CSMA/CD · CSMA/CA|Topology mô tả cách các nút được nối. Mạng bus dùng đường chung, hình sao tập trung vào thiết bị giữa. Ethernet dùng chung bán song công phát hiện va chạm bằng CSMA/CD. Wi-Fi dùng CSMA/CA để giảm khả năng va chạm. WAN có thể dùng dịch vụ truyền dẫn thuê ngoài.|Máy A và B > Chung môi trường > Tranh chấp > Áp dụng quy tắc truy nhập|Hai máy không nghe được nhau nhưng cùng liên lạc với một điểm truy cập là tình huống nút ẩn trong Wi-Fi.
23|Các máy đều kéo cáp riêng về một switch trung tâm. Đây là topology gì?|Hình sao|Bus đường trục|Vòng|Lưới đầy đủ|Các nhánh cùng gặp nhau tại nút trung tâm.
25|Wi-Fi dùng môi trường truyền nào giữa thiết bị và điểm truy cập?|Sóng vô tuyến|Cáp quang trực tiếp|Cáp xoắn đôi trực tiếp|Băng từ|Wireless LAN thay dây tới thiết bị bằng liên kết vô tuyến.
32|Hai nút cùng muốn phát trên đường dùng chung tạo ra tình trạng gì?|Tranh chấp đường truyền|Phân giải tên|Phân mảnh bộ nhớ|Nén dữ liệu|Contention xuất hiện khi nhiều nút cùng đòi sử dụng môi trường truyền.
33|Trong mạng bus cáp cổ điển, terminator thường đặt ở đâu?|Hai đầu đường trục|Trên mỗi CPU|Bên trong máy chủ web|Giữa mọi cặp máy|Đầu cuối kết thúc đường trục, giúp hạn chế phản xạ tín hiệu.
37|Ethernet dùng chung bán song công sử dụng cơ chế phát hiện va chạm nào?|CSMA/CD|CSMA/CA|DNS|SMTP|CD viết tắt của Collision Detection.
37|Cơ chế tránh va chạm được nêu cho Wi-Fi là gì?|CSMA/CA|CSMA/CD|HTTP|IMAP|CA là Collision Avoidance, nhằm giảm khả năng phát trùng.

#27 Mô hình trao đổi và phân tán|Peer-to-peer · Client/server · Intranet · VPN · Cloud computing|P2P cho phép các bên ngang hàng chia sẻ trực tiếp. Trong mô hình khách chủ, client khởi tạo yêu cầu và server chờ phục vụ. Intranet là mạng nội bộ. VPN cho phép người được cấp quyền truy cập từ xa qua kênh riêng. Hệ phân tán có thành phần chạy trên nhiều máy, gồm cụm, lưới và đám mây.|Client gửi yêu cầu > Server xử lý > Client nhận phản hồi|Nhóm nhỏ chia sẻ tệp trực tiếp dùng P2P. Cả lớp cùng tải bài từ máy chủ của trường dùng client/server.
27|Nhóm nhỏ chia sẻ tệp trực tiếp, không có máy chủ tệp riêng. Đây là mô hình gì?|P2P|Client/server tập trung|DNS|WAN thuê riêng|Các máy ngang hàng có thể cung cấp và nhận tài nguyên.
31|Mạng tài liệu dành riêng cho nhân viên công ty gọi là gì?|Intranet|Internet công cộng|PAN|CDN công cộng|Intranet do tổ chức quản lý, giới hạn người truy cập.
31|Công nghệ nào tạo kết nối riêng qua Internet cho nhân viên được phép truy cập từ xa?|VPN|Hub|HTML|DNS|Virtual Private Network tạo mạng riêng trên hạ tầng chung.
50|Trong mô hình khách chủ, phía nào thường khởi tạo yêu cầu dịch vụ?|Client|Server đang chờ|Switch|Repeater|Máy khách yêu cầu, máy chủ tiếp nhận và trả lời.
52|Đặc điểm của hệ phân tán là gì?|Các thành phần chạy trên nhiều máy phối hợp|Chỉ chạy trong một thanh ghi|Mọi máy phải nằm cùng phòng|Không có trao đổi dữ liệu|Cụm máy, lưới và đám mây là các ví dụ.

#54 Internet và dịch vụ|ISP · IPv4 · IPv6 · DNS · ICANN · FTP · SMTP · POP3 · IMAP · VoIP · CDN|Internet kết nối các mạng. ISP cung cấp đường truy cập. DNS phân giải tên miền, ICANN điều phối hệ thống định danh. FTP trao đổi tệp, SSH hỗ trợ phiên từ xa, SMTP gửi thư, POP3 và IMAP nhận hoặc truy cập thư. VoIP truyền thoại qua IP, CDN phân phối nội dung từ nhiều vị trí.|Tên miền > Tra DNS > Địa chỉ IP > Kết nối máy chủ|Khi gửi thư, máy chủ chuyển thư bằng SMTP. Điện thoại và laptop có thể đồng bộ cùng hộp thư bằng IMAP.
54|Mục tiêu thiết kế ban đầu của liên mạng được nhắc trong bài là gì?|Duy trì liên lạc khi có sự cố cục bộ|Gom mọi tệp vào một máy|Chỉ phục vụ phát video|Thay cáp bằng Wi-Fi|Kết nối nhiều mạng giúp giảm phụ thuộc vào một điểm riêng lẻ.
55|Một gia đình dùng cáp quang để vào Internet. Đơn vị trực tiếp bán kết nối đó thuộc nhóm nào?|Access ISP|Cơ quan quản lý tên miền|Máy chủ DNS có thẩm quyền|Nhà cung cấp nội dung CDN|Nhà cung cấp dịch vụ Internet cho người dùng cuối được gọi là access ISP hoặc ISP tầng 3.
57|Địa chỉ IPv4 và IPv6 dài lần lượt bao nhiêu bit?|32 và 128|32 và 64|48 và 128|64 và 256|IPv6 mở rộng không gian địa chỉ từ 32 lên 128 bit.
57|Dịch vụ nào phân giải tên miền thành địa chỉ IP?|DNS|FTP|SMTP|HTML|Domain Name System tra cứu bản ghi tên miền.
58|ICANN gắn với vai trò nào?|Điều phối tên miền và định danh Internet|Chuyển từng gói trong LAN|Lưu mọi trang web|Sản xuất card mạng|ICANN điều phối hệ thống tên và số định danh chung.
59|Giao thức nào có chức năng chính là truyền tệp?|FTP|IMAP|NNTP|SMTP|File Transfer Protocol phục vụ trao đổi tệp.
59|Cặp nào dùng để truy cập thư từ máy chủ thư?|POP3 và IMAP|SMTP và FTP|HTTP và DNS|IP và SSH|Hai giao thức xử lý phía nhận hoặc đọc thư.
60|Giao thức nào thường chuyển thư giữa các máy chủ email?|SMTP|POP3|IMAP|FTP|Simple Mail Transfer Protocol phụ trách gửi và chuyển tiếp.
61|Dịch vụ gọi thoại qua mạng IP được gọi là gì?|VoIP|CDN|FTP|NNTP|Voice over IP truyền tiếng nói dưới dạng dữ liệu IP.
61|Phân phối cùng video từ nhiều máy chủ gần người xem là chức năng của gì?|CDN|NIC|SMTP|PAN|Mạng phân phối nội dung giúp rút ngắn đường tới dữ liệu.

#63 Web và ngăn xếp giao thức|WWW · URL · HTTP · HTML · XML · TCP/IP · UDP|World Wide Web (WWW) là một dịch vụ trên Internet, gồm các tài liệu liên kết qua siêu liên kết. URL định vị tài nguyên, HTTP trao đổi nội dung. HTML mô tả trang, XML cho phép định nghĩa thẻ cho dữ liệu. JavaScript có thể chạy tại trình duyệt, PHP thường chạy tại máy chủ. TCP cung cấp luồng byte tin cậy theo thứ tự. UDP truyền datagram và không tự truyền lại khi mất.|Ứng dụng tạo thông điệp > Giao vận TCP hoặc UDP > Mạng IP > Liên kết truyền từng chặng|Khi mở một trang, trình duyệt yêu cầu tài liệu, máy chủ trả HTML. Trình duyệt đọc thẻ để hiện tiêu đề và liên kết.
117|World Wide Web (WWW) là gì?|Hệ thống tài liệu liên kết qua siêu liên kết trên Internet|Tên gọi khác của toàn bộ hạ tầng Internet|Một trình duyệt duy nhất cho mọi thiết bị|Mạng riêng chỉ nối các máy chủ thư|Web là một dịch vụ của Internet. Trình duyệt đọc siêu văn bản và đi theo hyperlink đến các tài liệu khác.
64|Trong URL https://example.org/docs/a.html, phần nào là tên máy chủ?|example.org|https|/docs/a.html|a.html|URL viết đầy đủ là Uniform Resource Locator. Tên máy nằm sau phần giao thức và trước đường dẫn.
65|Thẻ HTML nào mở tiêu đề cấp một?|<h1>|<p>|<a>|<img>|h1 là heading cấp 1, p tạo đoạn văn.
70|Ngôn ngữ nào cho phép xây dựng bộ thẻ tùy theo cấu trúc dữ liệu?|XML|SMTP|IP|TCP|Extensible Markup Language cho phép định nghĩa thẻ riêng.
71|Hoạt động nào diễn ra phía client khi xem web?|Trình duyệt chạy JavaScript xử lý nút bấm|Máy chủ chạy PHP|Máy chủ truy vấn kho nội bộ|Máy chủ tạo phiên trên server|Client-side diễn ra ở thiết bị người dùng.
72|Một trang web được yêu cầu qua HTTP trên TCP/IP. Thứ tự tầng khi gửi từ trình duyệt xuống đường truyền là gì?|Ứng dụng → giao vận → mạng → liên kết|Ứng dụng → mạng → giao vận → liên kết|Liên kết → mạng → giao vận → ứng dụng|Giao vận → ứng dụng → mạng → liên kết|HTTP ở tầng ứng dụng, TCP ở tầng giao vận, IP định tuyến tại tầng mạng rồi tầng liên kết truyền từng chặng.
72|Tầng nào trực tiếp truyền khung qua một liên kết tới nút kế tiếp?|Link|Network|Transport|Application|Tầng liên kết phụ trách truyền trên từng chặng.
75|Ứng dụng cần luồng byte đúng thứ tự và tự truyền lại phần mất. Nên chọn gì?|TCP|UDP|IP đơn thuần|Ethernet đơn thuần|TCP cung cấp giao vận tin cậy và sắp đúng thứ tự.
76|Điểm nào đúng với UDP ở tầng giao vận?|Không tự bảo đảm giao đủ và đúng thứ tự|Luôn đợi truyền lại mọi gói mất|Bắt buộc thiết lập luồng như TCP|Chỉ dùng cho thư điện tử|Ứng dụng tự quyết định cách xử lý datagram bị mất.

#78 An toàn mạng và đạo đức số|Malware · Spyware · Worm · DoS · Phishing · Encryption|Virus thường bám vào tệp, sâu có thể tự lan, Trojan giả dạng phần mềm hữu ích. Spyware thu thập thông tin, keylogger ghi phím. DoS làm dịch vụ mất khả dụng. Tường lửa lọc lưu lượng. Mã hóa bảo vệ nội dung, chứng thư liên kết danh tính với khóa công khai. Cần tôn trọng bản quyền và quyền riêng tư.|Người gửi > Mã hóa bằng khóa công khai của người nhận > Bản mã > Người nhận giải mã bằng khóa riêng|Thư giả danh trường yêu cầu cung cấp mật khẩu có dấu hiệu lừa đảo. Hãy kiểm tra qua kênh chính thức trước khi phản hồi.
78|Công cụ nào thực thi quy tắc cho phép hoặc chặn lưu lượng mạng?|Tường lửa|Trình nén|Bộ lặp|Bộ gõ|Firewall lọc lưu lượng theo chính sách.
81|Loại phần mềm gián điệp nào ghi lại thao tác gõ phím?|Keylogger|Adware chỉ hiện quảng cáo|Trình nén|Trình liên kết|Keylogger ghi nhận phím người dùng đã nhấn.
84|Mã độc tự lan giữa các máy mà không cần bám vào tệp chủ thường gọi là gì?|Worm|Virus bám tệp|Logic bomb thuần túy|Adware chỉ hiện quảng cáo|Sâu máy tính có khả năng tự lan truyền.
85|Điểm phân biệt DDoS với DoS từ một nguồn là gì?|Nhiều hệ thống cùng gây gián đoạn|Chỉ xảy ra khi mất điện|Chỉ đổi nội dung tệp|Không ảnh hưởng dịch vụ|Chữ D đầu là Distributed, tức phân tán.
88|Để mã hóa bí mật cho Bình theo mô hình khóa công khai, An dùng khóa nào?|Khóa công khai của Bình|Khóa riêng của Bình|Khóa công khai của An|Khóa riêng của An|Bình dùng khóa riêng tương ứng để giải mã.
98|Dùng trái phép thông tin cá nhân để mạo danh người khác gọi là gì?|Đánh cắp danh tính|Điện toán đám mây|Phân giải tên|Nén dữ liệu|Identity theft liên quan việc chiếm dụng danh tính.
99|Email giả danh nhà trường dụ nhập mật khẩu vào trang giả là ví dụ gì?|Phishing|Multicast|Streaming|Routing|Lừa đảo giả mạo nhằm lấy thông tin nhạy cảm.
116|Khi đưa thông tin từ Web vào báo cáo, nên làm gì?|Ghi nguồn và tuân thủ quyền sử dụng|Sao chép mọi thứ không ghi nguồn|Đổi tên tác giả thành mình|Coi mọi nội dung là miễn bản quyền|Khả năng truy cập công khai không đồng nghĩa được tự do sao chép.
`);
