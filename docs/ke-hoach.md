# KHẮC: KẾ HOẠCH WEBSITE ĐÈN VÀ ĐỒ KHẮC TÊN (v0.3)

> Cập nhật: 1/1/2027. Trạng thái: **chủ shop đã duyệt kế hoạch lúc 11:21 ngày 29/12/2026. Code giai đoạn 1 đã xong, đang làm giai đoạn 2.**
>
> **Chủ shop đã chốt:** bộ nhận diện **Khắc**. Web in 3D thứ hai, nhận diện mới hoàn toàn. Trưng bày, khách nhắn tin để chốt, có cá nhân hóa. Đổi món và bộ hàng dễ dàng, ví dụ đồ Tết. Sửa được nhược điểm của web khác. Repo `github.com/DungTriNguyen/personal-3d`, máy `D:\personal-3d`, tài liệu trên Google Drive. **Techstack Next.js và OpenNext trên Cloudflare, làm tương tự Time Machine. Web phải tối ưu SEO** (10:28 ngày 29/12/2026). **Tối ưu trên mọi thiết bị, làm cho điện thoại trước, dùng bản Next.js mới nhất** (11:21).
>
> Ký hiệu: ✅ đã chốt hoặc đã kiểm chứng, 💡 đề xuất của Claude chờ duyệt, ❓ cần chủ shop trả lời, 🧪 số tạm, phải thay trước khi mở bán.

File này là **bản kế hoạch duy nhất**. Mọi thay đổi sửa vào đây và ghi ở nhật ký cuối file.

---

## 0. Tóm tắt

- **Bán gì:** quà và đồ để bàn in 3D có khắc tên, đèn bán sau. Khách xem ảnh món thật, gõ tên để soát kiểu chữ, rồi nhắn Zalo hoặc Messenger để chốt.
- **Lời hứa:** món nào cũng có ảnh thật, đèn thì có ảnh lúc tắt và lúc bật. Khách duyệt hình trước khi shop in.
- **Vì sao khác:** nhiều nơi ở Việt Nam đã bán đèn in 3D, vài nơi nhận khắc tên. Trong các web đã mở ngày 28 và 29/12/2026, chưa web nào cho khách gõ tên rồi xem tên đó trên đèn lúc tắt và lúc bật.
- **Hai việc phải xong trước khi bán đèn:** in thử để biết chữ có hiện đúng khi bật không (mục 6.1), và hỏi rõ quy định hợp quy của đèn LED (mục 8.1).
- **Hàng xếp theo dịp:** Tết, Valentine, 8/3, tân gia, sinh nhật, bàn làm việc. Mở dịp mới là thêm dữ liệu, không sửa code.
- **Công nghệ:** Next.js 16 và OpenNext trên Cloudflare Workers, như Time Machine ✅. Đã chạy thử một bản nhỏ, mọi loại trang dự kiến đều chạy được (mục 5.2). Shop sửa nội dung ở trang quản trị, bấm Đăng thì web được dựng lại (ADR-005).
- **SEO:** gần như chưa ai gõ "đèn khắc tên" trên Google (khoảng 10 lượt mỗi tháng), trong khi "bảng tên để bàn" có khoảng 1.300 và "quà tân gia" khoảng 1.900. Vì vậy đèn là hình ảnh của thương hiệu, còn **bảng tên và các trang theo dịp là cửa vào từ Google** 💡 (mục 5.6).
- **Mốc:** mở bán chậm nhất **15/2/2027** với **8 món thật**, để có gần hai tuần nhận đơn 8/3 trước hạn 28/2. Tết 6/2/2027 chỉ bán thử vài món không có điện, qua tin nhắn.
- **Việc khó nhất không phải code** mà là in thật 8 món và chụp đẹp.

### Kế thừa gì từ các dự án trước

| Dự án | Dùng lại | Làm khác |
|---|---|---|
| **Dozu** | Nhắn tin thay giỏ hàng, tin nhắn soạn sẵn, link giữ lựa chọn, bộ sưu tập theo mùa, dấu `demo` chặn Google, bài học `SITE_URL` | Nhận diện mới hoàn toàn. Tên khách là việc chính chứ không phải dịch vụ thêm. Chỉ in 3D |
| **Time Machine** | Techstack, cấu hình OpenNext, kiến trúc tầng, lớp dữ liệu đổi được nguồn, bộ hàm SEO, ảnh chia sẻ tự tạo, ADR | Hai ngôn ngữ không cần `proxy.ts` (ADR-004). Thiếu `SITE_URL` thì build dừng |
| **Lavish Time** | Cấu hình Workers để đối chiếu | Không thanh toán, không ship quốc tế, không dùng vinext |
| **Pega** | Design token, tài liệu trong repo, danh sách kiểm tra | Không dùng form nhiều bước |

Không sửa code của bốn dự án trên.

---

## 1. Hồ sơ kinh doanh

| Mục | Nội dung |
|---|---|
| Tên | Khắc ✅ |
| Bán chính | Đèn có tên, chữ hiện khi bật 💡 |
| Bán kèm | Bảng tên, hộp, bình, chữ Phúc, móc khóa có khắc tên 💡 |
| Khách chính | Người 22 đến 40 tuổi mua quà có ý nghĩa: tân gia, kỷ niệm, 8/3, thầy cô 💡 |
| Khách phụ | Quán, khách sạn nhỏ, công ty đặt số lượng nhỏ 💡 |
| Không bán ở web này | Đồ chơi trẻ em và đồ nhiều màu. Nền tối không hợp, và đồ chơi có quy chuẩn an toàn riêng 💡 |
| Thị trường | Trong nước 💡 |
| Giá | Đèn 390.000 đến 590.000đ, món khắc tên 49.000 đến 300.000đ 🧪 |
| Kênh chốt | Zalo, Messenger là chính. Instagram, Telegram là phụ 💡 (link ❓) |
| Giỏ hàng, thanh toán | Không có ở bản đầu ✅ |
| Tự in hay đặt xưởng | Đặt xưởng hoặc cá nhân có máy in để thử trước ✅ |
| Không đưa lên web, repo, Drive | Giá vốn, lợi nhuận, nhà cung cấp, thông tin khách |

### 1.1 Luồng mua

```
Xem ảnh món thật → gõ tên, thấy kiểu chữ và màu → chọn món, kiểu khắc
→ "Nhắn shop" (web chép sẵn nội dung, link và mã đối chiếu)
→ shop vẽ, gửi hình duyệt và ngày giao → khách soát từng dấu, đặt cọc
→ in, chà mép, thử đèn → shop gửi ảnh hoặc video món thật → giao
```

### 1.2 Chính sách đề xuất 💡 ❓

Lấy khung của Dozu, chủ shop chỉnh con số sau. Các số nằm trong một file `terms.json`.

| Mục | Đề xuất |
|---|---|
| Hàng lỗi, sai bản đã duyệt | Báo trong 7 ngày, làm lại hoặc hoàn tiền, shop trả phí giao |
| Đổi ý với món có tên | Không nhận lại |
| Đặt cọc món có tên | 50% |
| Sửa hình trước khi in | Miễn phí 2 lần |
| Thời gian làm | Ghi theo từng mẫu, chỉ ghi số đã làm được thật |
| Tên và ảnh khách gửi | Chỉ dùng để làm món. Muốn đăng ảnh món lên mạng thì hỏi khách trước |

### 1.3 Quy tắc lời nói ✅

- Không bịa đánh giá, số đã bán, đếm ngược hay giá gốc gạch ngang.
- Khung xem thử ghi rõ "Hình xem thử", ảnh thật ghi "Ảnh món thật".
- Mẫu nào cũng ghi giá hoặc giá "từ". Không để trống chữ "Liên hệ".
- Không nhận nhân vật, logo khi khách không có quyền.
- Chưa có giấy thì không ghi "đã chứng nhận", "hợp quy", "chống cháy".
- Nói đúng cách làm: chữ được dựng vào khối rồi in cùng món, không phải chạm tay hay khắc laser sau khi in.
- Giọng ít lời, mỗi câu một ý, xưng shop, gọi bạn. Tránh "sang trọng", "đẳng cấp", "siêu đẹp", "giá sốc".

---

## 2. Thương hiệu

Bộ file nằm trong `brand/`, cách dùng ở `brand/README.md`.

### 2.1 Tên Khắc ✅

Khắc là chạm chữ lên món đồ, cũng là một khắc muốn giữ lại. Một tiếng, nói đúng việc, đọc lên là nhớ.

Ba điểm yếu cần xử lý:

- **Viết không dấu dễ đọc thành "khác".** Tên miền và tên trang mạng xã hội nên ghép thêm một chữ nói rõ ngành, không để "khac" đứng một mình 💡.
- **Tên miền ngắn đã có chủ:** `khac.vn`, `khac.com.vn`, `khac.com` (tra ngày 29/12/2026). Danh sách tên ghép còn trống gửi riêng cho chủ shop, không ghi ở file công khai này ❓.
- **Nhãn hiệu:** tìm trong [kho nhãn hiệu của WIPO](https://branddb.wipo.int/), phần dữ liệu Việt Nam, chưa thấy nhãn nào chỉ gồm chữ "Khắc". Có vài nhãn chứa chữ này: Khắc Duy, Khắc Trung, Hữu Khắc, Khoảnh Khắc. Chữ "khắc" tả thẳng cách làm nên đăng ký riêng một chữ có thể khó, đăng ký cả hình logo hoặc tên ghép chắc hơn.

Đây là tra nhanh, **không thay ý kiến pháp lý**. Trước khi in bao bì nên nhờ đơn vị sở hữu trí tuệ tra lại.

### 2.2 Phong cách "ảnh thật, nền sáng" ✅

Chủ shop chê bản đen đỏ "trông ma mị" và hình chữ khắc dựng máy "quá xấu" (29/12/2026), nên đổi:

- Nền sáng, ảnh chụp món thật thật lớn. Ưu tiên ảnh đọc được tên trên món.
- Một màu chính cho nút, link và dải đậm. Màu khác để ảnh món mang vào.
- Góc gần vuông, 2 đến 3 px. Đường kẻ mảnh, ít khung.
- Tránh: nền đen cạnh đỏ, chữ phát sáng, nền chuyển màu, hoa văn rồng phượng, chữ viết tay, **hình món hoặc chữ khắc dựng trên máy**.

### 2.3 Màu ✅

Chủ shop chọn **Men ngọc** ngày 29/12/2026, trong ba bảng dựng trên trang chủ thật.

| Bảng | Dùng ở đâu | Nền | Chữ chính | Chữ phụ | Nút |
|---|---|---|---|---|---|
| **Sáng** | Mặc định | `#f7fbf9` | `#15302a` (13,5:1) | `#48625b` (5,6:1) | `#17685a`, chữ trắng (6,6:1) |
| **Tối** | Khách bấm nút đổi | `#12241f` | `#e6f2ee` (14,1:1) | `#a9c0b8` (7,2:1) | `#8fd3c1`, chữ `#12241f` (9,4:1) |
| **Dải đậm** | Dòng báo trên cùng, chân trang | `#14493f` | `#f1faf7` (9,6:1) | `#b7d6cd` (5,2:1) | |

Số trong ngoặc là độ tương phản, mức cần đạt là 4,5:1. Trang Tết giữ nền chung, chỉ đổi màu nhấn sang đỏ tươi `#b8261c`.

### 2.4 Chữ và logo ✅

- **Tiêu đề và chữ khắc:** Viaoda Libre. **Nội dung, giá, nút:** Commissioner 400, 500, 600. Đủ dấu tiếng Việt, giấy phép mở, lưu cùng web (66 KB cho cả hai).
- **Logo chữ:** ba bản theo cỡ. Bản chính rộng từ 160 px, bản nhỏ 80 đến 160 px, bản rất nhỏ 56 đến 80 px. Nhỏ hơn nữa thì dùng biểu tượng.
- **Biểu tượng:** hai cái dấu của chữ ắ, thành đĩa đèn dầu và ngọn lửa. Rộng từ 10 mm là in được dưới đáy món.
- **Chữ in lên món phải là bản dày nét.** Nét mảnh nhất của Viaoda Libre chỉ dày 1,6% chiều cao chữ hoa, in nhỏ là mất nét. Cách làm dày, cỡ nhỏ nhất và cách tách dấu nằm trong `brand/README.md`.

### 2.5 Đổi bộ nhận diện, hoặc mở thêm web khác sau này

1. Màu, chữ, logo nằm trọn trong `brand/`. Thay thư mục này bằng một bộ khác có cùng cách sắp xếp thì màu, chữ và logo trên web đổi theo.
2. Tên, khẩu hiệu, tên miền và link liên hệ chỉ nằm ở `src/shared/config/brand.ts`. Có bài kiểm tra chặn việc viết cứng tên miền, link và khẩu hiệu ở chỗ khác.
3. Repo, Worker và mã sản phẩm **không mang tên thương hiệu**: repo `personal-3d`, mã `P3-01`.
4. Code chia hai phần. **Phần chung** gồm món, dịp, danh sách, nhắn tin, tìm kiếm, chính sách. **Phần riêng** của mỗi thương hiệu chỉ có trang chủ và công cụ thử chữ. Mở web thứ ba, thứ tư thì giữ phần chung, làm lại phần riêng.
5. Phần phải làm bằng tay: logo mới, tên miền, trang mạng xã hội, bao bì. Logo Khắc vẽ riêng theo chữ ắ nên không tự sinh ra logo cho tên khác.

---

## 3. Nghiên cứu rút ra gì

Báo cáo đầy đủ và bảng giá nằm cùng thư mục Drive.

| Nhược điểm hay gặp | Web này làm thế nào | Kiểm bằng cách nào |
|---|---|---|
| Xem trước nhưng không có ảnh món đã in | Mẫu chỉ được hiện khi có ảnh thật và ngày in thử. Đèn phải đủ ảnh lúc tắt và lúc bật | Dữ liệu thiếu thì build dừng |
| Gõ tên vào ô ghi chú | Ô tên riêng, gõ tới đâu thấy tới đó, báo ngay khi quá dài hoặc có ký tự không in được | Bài kiểm tra với tên có dấu |
| Quá nhiều lựa chọn | Tối đa ba bước: tên, kiểu khắc, màu | Duyệt ở mỗi mẫu |
| Nút nổi che nội dung trên điện thoại | Một thanh liên hệ ở đáy, không cửa sổ bật lên | Xem ở 360 px |
| "Liên hệ" thay cho giá | Luôn có giá, số ngày làm và điều làm giá đổi | Dữ liệu bắt buộc có giá |
| Số bán, sao, đếm ngược khó tin | Không có thì không hiện. Số ngày tới dịp lễ tính theo lịch thật | Không có trường dữ liệu cho số bán |
| Mục trống, chữ mẫu còn sót | Dịp dưới 3 món tự ẩn | Bài kiểm tra |
| Nhân vật có bản quyền | Mỗi mẫu ghi nguồn thiết kế và quyền bán | Dữ liệu bắt buộc, chỉ dùng nội bộ |

**Giá đèn đang bán** (xem ngày 28 và 29/12/2026):

| Loại | Khoảng giá |
|---|---|
| Đèn trang trí in 3D, không khắc tên | 239.000 đến 406.000đ |
| Đèn in 3D in ảnh, có nơi thêm tên | 228.000 đến 627.000đ, vài mẫu tới 1.340.000đ |
| Đèn mica khắc tên | Khoảng 70.000 đến 250.000đ (mới xem ở trang kết quả tìm kiếm, chưa mở từng trang) |

Web mẫu đang để 580.000 đến 760.000đ, cao hơn mặt bằng. Đề xuất 390.000 đến 590.000đ, tính lại theo giờ in và nhựa thật 💡 🧪.

---

## 4. Sitemap

```
/                        Trang chủ, mở đầu bằng ảnh món thật có tên
/chu-de/[slug]           Một dịp hoặc nhóm: den, tet, valentine, 8-3, tan-gia, sinh-nhat, ban-lam-viec
/mon                     Tất cả món, lọc theo nhóm và giá
/mon/[slug]              Chi tiết món, gõ tên ngay trên ảnh
/xem/[slug]?...          Link thiết kế để gửi shop hoặc bạn bè, không cho lên Google
/danh-sach               Món khách đã lưu, gửi shop một lần
/lam-rieng               Làm riêng món khắc tên chưa có trên web
/goi-y/[slug]            Bài giúp chọn quà và lời khắc: tan-gia-nen-tang-gi, loi-chuc-tan-gia 💡
/cach-dat                Các bước, thời gian, hạn đặt từng dịp
/hoi-dap                 Hỏi đáp theo nhóm, bảng nhựa
/ve-chung-toi            Vì sao có tên này, chữ làm ra sao, shop giữ điều gì, mẫu lấy từ đâu. Thêm người làm và địa chỉ khi chủ shop gửi ❓
/chinh-sach/[slug]       dat-hang, giao-hang, doi-tra, du-lieu
/lien-he
/nguon-mau               Tên tác giả, link gốc, giấy phép của từng mẫu in và ảnh
/quan-tri                Trang của shop, phải đăng nhập, không lên Google (ADR-005)
```

Web có tiếng Việt và tiếng Anh, mặc định là tiếng Việt. Bản tiếng Anh ở `/en`, đủ mọi trang, xem ADR-004. Trang tìm quà theo người nhận để lại, làm khi đã có trên 20 món.

### 4.1 Trang chủ

Theo web mẫu chủ shop đã xem:

1. **Đầu trang:** ảnh lớn món thật có khắc tên, ô gõ tên với mẫu chữ đổi theo, chọn màu nhựa, nút sang trang món.
2. **Chữ được làm thế nào:** khắc nổi, khắc chìm, xuyên sáng, mỗi kiểu một ảnh chụp món thật.
3. **Món đang nhận đặt**, ảnh lớn.
4. **Khắc cho dịp nào?** Sáu dịp, có số ngày còn lại và hạn đặt.
5. **Từ cái tên tới món đồ:** bốn bước, ảnh thật.
6. **Đặt làm riêng.**
7. **Nhựa nào cho món nào:** PLA, PETG, PLA pha gỗ.
8. **Hỏi đáp** và liên hệ.

Không có mục đánh giá cho tới khi có đánh giá thật.

### 4.2 Trang món

Ảnh thật, tên, đoạn tả viết riêng cho món đó, giá, số ngày làm, ô gõ tên, kiểu khắc, màu, kích thước cạnh vật quen thuộc, nút nhắn shop, nhựa và cách giữ, giới hạn về nóng và va đập, món cùng dịp. Món có điện ghi thêm nguồn, công suất và số giấy hợp quy.

### 4.3 Công cụ gõ tên

| Phần | Cách làm |
|---|---|
| Mẫu chữ | Tên khách hiện phẳng trên nền màu nhựa, đúng phông sẽ khắc, tự nhỏ lại khi tên dài. Không giả vật liệu, bóng đổ hay nét lõm: món trông ra sao thì xem ảnh chụp |
| Giới hạn | Tính từ bề rộng thật của chữ trên từng mẫu, sao cho nét mảnh nhất dày từ 0,8 mm. Quá dài thì báo ngay dưới ô nhập. Web mẫu đang chặn ở 14 ký tự 🧪 |
| Kiểu khắc | Mỗi món chỉ hiện kiểu làm được |
| Lưu | Nằm trên link và trong máy khách. Web không lưu tên khách lên máy chủ |
| Khớp với món thật | Mẫu nào in thử xong, ảnh thật giống hình xem thử thì mới mở công cụ cho mẫu đó |

**Nhắn shop:** tin nhắn gồm tên món, mã món, tên cần khắc, kiểu, màu, giá, link và **mã đối chiếu 4 ký tự**. Mã tính từ chính các lựa chọn, nên hai bên nhìn mã là biết có đang nói về cùng một bản hay không. Khách đổi một chữ thì mã đổi.

- Zalo không điền sẵn tin được, nên web chép sẵn rồi nhắc khách dán. Messenger có thể điền sẵn. Dozu đã làm cách này.
- **Xuất cho người in 💡:** từ link thiết kế, shop tải được file SVG đúng kích thước, nét đã làm dày, dấu đã tách. Bớt gõ lại, bớt sai tên.

---

## 5. Kỹ thuật

### 5.1 Techstack ✅ (phiên bản mới nhất dùng được với nhau ngày 29/12/2026, khóa lại khi khởi tạo)

Khung chính do chủ shop chốt. Các dòng còn lại là đề xuất đi theo Time Machine.

| Lớp | Công nghệ | Lý do |
|---|---|---|
| Khung | **Next.js 16.5.3**, React 19.3.1, App Router | Trang dựng sẵn, Google đọc được ngay. Không dùng bản dưới 16.5.2 vì thiếu [bản vá bảo mật tháng 12/2026](https://nextjs.org/blog/december-2026-security-release) |
| Đưa lên Cloudflare | **`@opennextjs/cloudflare` 1.21.2**, Wrangler 4.177 | Như Dozu, Pega, Time Machine |
| Ngôn ngữ | TypeScript 6.0.3, strict | Chưa lên bản 7 vì bộ lint của Next.js chỉ nhận TypeScript dưới 6.1 |
| Giao diện | Tailwind CSS 4.3, biến màu từ `brand/mau.css` | Đổi bảng màu là đổi một thuộc tính |
| Kiểm dữ liệu | Zod 4, chạy lúc build | Thiếu ảnh thật, thiếu giá, thiếu giấy hợp quy thì dừng |
| SEO | Metadata, sitemap, robots có sẵn trong Next.js, cộng bộ hàm viết theo Time Machine | Mỗi trang mới tự có đủ phần SEO, xem 5.6 |
| Công cụ gõ tên | Canvas và WebGL viết tay | Không tải thư viện 3D, trang đầu nhẹ |
| Xuất SVG cho người in | `opentype.js` 2, chỉ tải ở trang của shop | Khách không phải tải |
| Hiệu ứng | CSS | Tắt khi máy bật giảm chuyển động |
| Ảnh | `sharp`, nhiều cỡ tạo sẵn | Không tốn phí xử lý ảnh của Cloudflare |
| Kiểm thử | Vitest 5, Playwright 1.66, axe | Logic, thao tác thật, tiếp cận |
| Chất lượng code | ESLint 9 với `eslint-plugin-boundaries`, Prettier, husky, commitlint | Chặn gọi ngược tầng, như Time Machine. Lên ESLint 10 khi bộ lint của Next.js hỗ trợ chính thức |
| Trang quản trị | Durable Object dùng SQLite, Cloudflare Access, Deploy Hook, `jose` | Không phải tạo kho riêng, không cần R2, trang khách vẫn tĩnh, xem [ADR-005](adr/005-trang-quan-tri.md) |

### 5.2 Next.js với OpenNext: đã thử gì, phải giữ gì

**Vì sao chọn:** chủ shop muốn cùng một cách làm với Time Machine. Dozu và Pega cũng dùng OpenNext, nên cấu hình, cách build và bộ hàm SEO dùng lại được. Lý do đầy đủ nằm ở `docs/adr/001-nextjs-opennext.md`.

**Điều nên biết:** [Cloudflare hiện khuyên dùng vinext](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/) cho dự án Next.js mới. OpenNext vẫn ra bản đều, bản gần nhất ngày 18/12/2026. Code web viết theo chuẩn Next.js, phần riêng của Cloudflare chỉ nằm trong `data/` và file cấu hình, nên sau này đổi được mà không phải viết lại.

**Đã chạy thử ngày 29/12/2026** một bản nhỏ trên máy, bằng trình giả lập của Cloudflare, chưa đưa gì lên mạng:

| Thử | Kết quả |
|---|---|
| Trang chủ, trang dịp, trang món, link thiết kế, sitemap, robots | Đều trả 200, lấy từ bản dựng sẵn |
| Địa chỉ không có | Trả đúng 404, có `noindex`, viết cả hai ngôn ngữ |
| Hai ngôn ngữ | Mỗi trang có địa chỉ chuẩn của chính nó và cặp `hreflang` vi, en, `x-default` là bản tiếng Việt. Không tự chuyển trang theo ngôn ngữ của máy |
| Địa chỉ cũ của món | Chuyển hướng 308 sang địa chỉ mới |
| Tiêu đề, mô tả, giá, dữ liệu có cấu trúc | Có sẵn trong HTML, không đợi JavaScript |
| Thiếu `SITE_URL` | Build dừng và báo lỗi. Riêng bản dựng thử của nhánh trên Cloudflare dùng giá trị tạm và chặn Google |
| JavaScript của một trang tối giản | 137 KB nén |
| Cỡ Worker | Khoảng 4,5 MB. [Giới hạn của Cloudflare](https://developers.cloudflare.com/changelog/post/2026-09-04-increased-worker-size-limit/) là 64 MB |

**Bảy điều phải giữ**, rút từ lần thử và từ Time Machine:

1. Trang công khai đều dựng sẵn lúc build. Chưa bật Cache Components.
2. `SITE_URL` kiểm lúc `next.config.ts` chạy, luật ở `scripts/bien-build.ts`, rồi ghi cứng lúc build. Bản của `main` thiếu biến thì build dừng, chỉ nhánh dựng thử trên Cloudflare được dùng giá trị tạm. Nếu kiểm trong code trang thì build vẫn xanh mà web chạy ra lỗi 500, lần thử đầu đã gặp.
3. Chỉ đưa lên bằng `opennextjs-cloudflare deploy`. Dùng thẳng `wrangler deploy` thì các trang dựng sẵn không được chép vào bộ nhớ đệm.
4. Không có `proxy.ts`. OpenNext chạy được file này nhưng tự ghi là còn thử nghiệm. Bản tiếng Anh làm bằng hai nhóm địa chỉ dựng sẵn, khác Time Machine, lý do ở ADR-004.
5. Trang `/xem` đọc tên khách ở trình duyệt, không ép `force-static`, vì ép thì React báo lỗi khi mở trang.
6. Ảnh thu nhỏ sẵn bằng `sharp`, không dùng bộ xử lý ảnh của Next.js.
7. Mỗi tháng xem bản mới của Next.js và OpenNext một lần. Có bản vá bảo mật thì cập nhật ngay.

**Trang dựng sẵn không tự đổi theo ngày.** Số ngày còn lại và nhãn "đang nhận đặt" hoặc "đã đóng" do trình duyệt tính theo giờ Việt Nam từ ngày ghi trong dữ liệu. Thứ tự các dịp ở trang chủ tính lúc build, nên chuyển mùa hoặc thêm món thì đưa web lên lại một lần. Từ trang quản trị, bấm Đăng là web được dựng lại và thứ tự tính lại (ADR-005).

### 5.3 Kiến trúc tầng, như Time Machine (lint chặn chiều ngược)

```
app/ → features/ → shared/ → domain/
app/ → data/ → content/ (JSON, lúc build lấy từ bản đã đăng ở trang quản trị)
shared/config/brand.ts đọc brand/brand.json
```

```
personal-3d/
├─ brand/              brand.json, mau.css, logo/, chu/
├─ docs/               ke-hoach.md, adr/
├─ next.config.ts  open-next.config.ts  wrangler.jsonc  eslint.config.mjs
├─ worker/             cửa vào và kho nội dung của trang quản trị
├─ scripts/            lấy nội dung đã đăng, thu nhỏ ảnh, tạo ảnh chia sẻ 1200 × 630, kiểm SEO
├─ public/             ảnh đã thu nhỏ
├─ src/
│  ├─ app/             địa chỉ trang, mỗi file vài dòng. (vi) và (en) cùng gọi _trang/
│  │                   kèm sitemap.ts, robots.ts, llms.txt/, global-not-found.tsx
│  ├─ features/
│  │  ├─ trang-chu/    ảnh đầu trang, ba kiểu chữ              (riêng của Khắc)
│  │  ├─ thu-chu/      ô gõ tên, đo chữ, mẫu chữ phẳng         (riêng của Khắc)
│  │  ├─ khung-trang/  mon/  chu-de/  nhan-tin/                (phần chung)
│  │  └─ danh-sach/  lam-rieng/  goi-y/                        (phần chung)
│  ├─ shared/
│  │  ├─ ui/           ảnh, logo, biểu tượng, đường dẫn trang, hỏi đáp
│  │  ├─ lib/          seo.ts, seo-trang.ts, json-ld.tsx
│  │  └─ config/       brand.ts, câu chữ giao diện, danh sách trang thông tin, link liên hệ
│  ├─ domain/          kiểu, luật: giới hạn chữ, tính giá, hạn đặt, mã đối chiếu, tin nhắn
│  ├─ data/            nơi duy nhất đọc content
│  └─ content/         chu-de.json, mon.json, mau-nhua.json, hoi-dap.json, dieu-khoan.json,
│                      chinh-sach.json, goi-y.json, và en/ chứa phần chữ tiếng Anh
├─ tests/              don-vi/ (luật, dữ liệu), trinh-duyet/ (thao tác, sáu cỡ màn hình, tiếp cận)
└─ README.md  AGENTS.md
```

### 5.4 Dữ liệu

| Nhóm | Trường chính |
|---|---|
| **Dịp, nhóm** | slug, tên, câu mở, màu nhấn riêng (`tet`), ảnh bìa, ngày lễ, ngày mở, ngày đóng, hạn đặt, thứ tự |
| **Món** | slug, mã `P3-01`, tên, các dịp, giá, các kiểu và giá cộng thêm, kích thước, số ngày làm, nhựa, lưu ý, ảnh thật, ngày in thử, `demo` |
| **Khắc chữ** | kiểu khắc cho phép, bề rộng và chiều cao vùng chữ tính bằng mm, phông, vị trí chữ |
| **Đèn** | ảnh lúc tắt, ảnh lúc bật, nguồn điện, công suất tối đa |
| **Hợp quy** | số giấy, nơi cấp, ngày hết hạn. Bắt buộc với món có điện, thiếu thì build dừng |
| **Quyền thiết kế** | tự vẽ, hoặc mẫu theo giấy phép CC0, CC BY, CC BY-SA. Mẫu theo giấy phép phải ghi tên mẫu, tác giả, link gốc ([ADR-003](adr/003-mau-in-theo-giay-phep.md)) |
| **Màu nhựa** | tên, mã màu hiển thị, ảnh cuộn thật, còn hàng |
| **SEO**, có ở món, dịp và bài gợi ý | tiêu đề, mô tả, lời tả từng ảnh, ngày cập nhật thật, các địa chỉ cũ. Thiếu tiêu đề, mô tả hoặc lời tả ảnh thì build dừng |

- Một món nằm được trong nhiều dịp. Hết mùa thì đóng dịp, món vẫn còn.
- Dịp mở và đóng theo ngày trong dữ liệu, tính theo giờ Việt Nam (cách làm ở mục 5.2). Trang của dịp đã đóng vẫn còn, ghi rõ ngày mở lại.
- **Thêm dịp mới:** thêm một mục trong `chu-de.json`, gắn vào ít nhất 3 món, thêm ảnh bìa. Không sửa code.

### 5.5 Mobile first và chỉ tiêu ✅

Thiết kế và viết code cho màn hình 360 px trước, rồi mở rộng dần ra máy tính bảng và máy tính. [Google dùng bản điện thoại để lập chỉ mục](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing), nên đây cũng là việc của SEO.

- CSS viết cho điện thoại trước, chỉ thêm luật khi màn hình rộng hơn. Nội dung, tiêu đề và dữ liệu có cấu trúc giống nhau trên mọi máy.
- Ô nhập chữ từ 16 px để iPhone không tự phóng to. Vùng bấm từ 44 px. Không có thao tác nào chỉ dùng được bằng cách rê chuột.
- Nút đặt nằm ở thanh đáy, vừa tầm ngón cái, chừa chỗ cho vạch vuốt của máy. Gõ tên thì khung xem thử vẫn thấy được khi bàn phím đang mở.
- Mỗi cỡ màn hình tải ảnh vừa cỡ của nó. Máy yếu, mạng chậm hoặc bật giảm chuyển động thì bỏ hiệu ứng, chức năng giữ đủ.
- Thử trên trình giả lập ở mọi lần sửa. Trước khi mở web thử thêm trên iPhone và Android thật.


| Mục | Mức cần đạt |
|---|---|
| Tốc độ trên mạng thật, điện thoại | LCP dưới 2,5 giây, INP dưới 200 ms, CLS dưới 0,1 |
| Ảnh cảnh đèn trên điện thoại | Ảnh bật dưới 130 KB và tải trước, ảnh tắt dưới 80 KB và tải sau (web mẫu: 121 KB và 77 KB) |
| JavaScript trước khi dùng được | Dưới 200 KB nén. Riêng Next.js và React đã chiếm khoảng 137 KB, nên code của web còn khoảng 60 KB |
| Màn hình | 320, 360, 390, 430, 768, 1024, 1440, 1920 px, xoay ngang, không tràn ngang |
| Tiếp cận | WCAG 2.2 mức AA, dùng được bằng bàn phím, vùng bấm từ 44 px |
| Mở trong app | Thử từ trình duyệt trong Zalo và Facebook |

### 5.6 SEO ✅ (ưu tiên của chủ shop)

#### Khách gõ gì trên Google

Lượt tìm trung bình mỗi tháng ở Việt Nam, từ 12/2025 đến 11/2026. Nguồn: dữ liệu Google Ads lấy qua DataForSEO ngày 29/12/2026, số đã làm tròn.

| Nhóm | Từ khóa và lượt tìm | Rút ra |
|---|---|---|
| Đồ khắc tên | đèn khắc tên 10, đèn ngủ khắc tên 30, quà tặng khắc tên 110, quà tặng cá nhân hóa 110 | Khách chưa có thói quen gõ cụm này. Không thể trông vào nó |
| Bảng tên | **bảng tên để bàn 1.300**, biển chức danh 720, biển tên để bàn 390, bảng tên chức danh 390 | Đều quanh năm, đúng món shop làm được, không có điện |
| Tân gia | **quà tân gia 1.900**, quà tặng tân gia 1.300, tân gia nên tặng gì 880, lời chúc tân gia 720 | Đều quanh năm, hợp với đồ khắc tên gia chủ |
| In 3D | in 3D theo yêu cầu 1.600, móc khóa theo yêu cầu 390, móc khóa chữ cái 320, móc khóa khắc tên 140 | Từ 1/1/2027 không nhắm nhóm này. Web giữ phần quà và đồ khắc tên |
| Đèn | chao đèn 1.900, đèn ngủ để bàn 1.000, đèn decor 880, đèn in 3D 170 | Làm sau khi rõ quy định ở mục 8.1 |
| Theo mùa, tháng cao nhất | quà 8/3 33.100 (tháng 3), quà 20/10 40.500 (tháng 10), quà 20/11 9.900 (tháng 11), quà Valentine 14.800 (tháng 2), chữ Phúc 9.900 (tháng 2) | Rất đông trong vài tuần. Trang nên có trước dịp hai đến ba tháng |

- Số này chỉ là Google. TikTok, Shopee, Facebook không nằm trong đó, nên từ khóa thấp **không có nghĩa là không ai mua đèn khắc tên**.
- Đã xem trang kết quả trên điện thoại của 10 từ khóa. Cả 10 đều có phần trả lời của AI, 7 có dải ảnh. Từ khóa về món do Shopee, bài Facebook và shop nhỏ chiếm, nên web mới vẫn có chỗ chen vào. Từ khóa về dịp do các bài "15 gợi ý…" của nhà bán lẻ chiếm, khó hơn.

#### Trang nào nhắm từ khóa nào 💡

| Trang | Từ khóa chính | Từ khóa đi kèm | Tiêu đề đề xuất |
|---|---|---|---|
| `/` | tên thương hiệu | đồ in 3D khắc tên | Khắc, đồ in 3D khắc tên |
| `/mon/bang-ten-de-ban` | bảng tên để bàn | biển tên để bàn, biển chức danh | Bảng tên để bàn khắc tên theo yêu cầu \| Khắc |
| `/chu-de/tan-gia` | quà tân gia | quà tặng tân gia, quà mừng tân gia | Quà tân gia khắc tên gia chủ \| Khắc |
| `/goi-y/tan-gia-nen-tang-gi` | tân gia nên tặng gì | | Tân gia nên tặng gì? Chọn theo ngân sách \| Khắc |
| `/goi-y/loi-chuc-tan-gia` | lời chúc tân gia | | Lời chúc tân gia ngắn, vừa để khắc lên quà \| Khắc |
| `/chu-de/8-3` | bình hoa khắc tên | hoa tulip in 3D, tặng 8/3 | Tulip, bình hoa khắc tên người nhận dịp 8/3 \| Khắc |
| `/chu-de/valentine` | bình hoa trái tim khắc lời nhắn | tulip khắc tên, Valentine | Bình hoa trái tim khắc lời nhắn tặng Valentine \| Khắc |
| `/chu-de/sinh-nhat` | đánh dấu sách khắc tên | món khắc tên tặng sinh nhật | Đánh dấu sách, bình hoa khắc tên tặng sinh nhật \| Khắc |
| `/chu-de/tet` | quà Tết khắc tên | bảng tên, thẻ quà Tết | Quà Tết khắc tên gia đình, bảng tên, thẻ quà \| Khắc |
| `/mon/moc-khoa-ten` | móc khóa khắc tên | móc khóa tên | Móc khóa khắc tên hai màu \| Khắc (đang ẩn) |
| `/lam-rieng` | làm riêng món khắc tên | đặt món khắc tên theo ý | Làm riêng món khắc tên chưa có trên web \| Khắc |

Mỗi từ khóa chính chỉ giao cho một trang, để các trang không tranh nhau. Ba trang 8/3, Valentine, sinh nhật chỉ nói món lẻ khắc tên, không nhắm từ khóa quà chung như "quà 8/3" và không bán hộp quà gói sẵn (chủ shop chọn 29/12/2026). Trang 20/10 và 20/11 làm sau khi mở web, trước dịp hai đến ba tháng. "Khắc" là chữ thường gặp, nên trang chủ và ảnh chia sẻ luôn ghi kèm ngành hàng.

#### Kỹ thuật, có từ ngày đầu

| Việc | Cách làm | Kiểm bằng cách nào |
|---|---|---|
| Google đọc được ngay | Trang dựng sẵn. Tiêu đề, mô tả, giá, chữ và ảnh nằm trong HTML | Bài kiểm tra đọc HTML khi tắt JavaScript |
| Mỗi trang một bộ thông tin | Một hàm `pageMetadata()` cho mọi trang: tiêu đề, mô tả, địa chỉ chuẩn, ảnh chia sẻ | Không có hai trang trùng tiêu đề hoặc mô tả |
| Địa chỉ | Ngắn, không dấu, có nghĩa, giữ nguyên qua các năm: `/chu-de/8-3`, không phải `/chu-de/8-3-2027`. Đổi địa chỉ thì ghi địa chỉ cũ để tự chuyển hướng | Bài kiểm tra địa chỉ cũ trả 308 |
| Sitemap | Tự sinh từ dữ liệu, kèm ảnh, ngày cập nhật là ngày sửa thật. Chỉ có trang được lên Google | So sitemap với danh sách trang |
| Trang không lên Google | `noindex` cho `/xem`, `/danh-sach`, món `demo` và địa chỉ `workers.dev`. Không chặn các trang này trong `robots.txt`, vì chặn thì [Google không đọc được `noindex`](https://developers.google.com/search/docs/crawling-indexing/block-indexing) | Bài kiểm tra |
| Dữ liệu có cấu trúc | Trang món: `Product` với giá, tiền VND, tình trạng, đúng như giá đang hiện. Mọi trang trong: `BreadcrumbList`. Trang chủ: `OnlineStore`, `WebSite`. Không có điểm sao khi chưa có đánh giá thật | [Công cụ kiểm tra của Google](https://search.google.com/test/rich-results) |
| Ảnh | Dùng thẻ `<img>` cho mọi ảnh món, kể cả cảnh đèn, vì [Google không đọc ảnh nền CSS](https://developers.google.com/search/docs/appearance/google-images). Tên file có nghĩa, lời tả đúng ảnh, đủ cỡ, không làm trang bị giật | Lint, axe, Lighthouse |
| Ảnh chia sẻ | JPEG 1200 × 630, tự tạo từ ảnh thật của từng món và dịp | Dán link vào Zalo, Messenger |
| Liên kết trong web | Từ trang chủ tới món nào cũng trong ba lần bấm. Bài gợi ý dẫn tới món, món dẫn tới dịp | Bài kiểm tra không có trang mồ côi |
| Tốc độ | Theo mục 5.5 | Search Console, PageSpeed |

Không tốn công vào những thứ không còn tác dụng: Google đã [bỏ phần hỏi đáp mở rộng trong kết quả tìm kiếm](https://developers.google.com/search/updates) từ tháng 5/2026, và nói `llms.txt` [không giúp cũng không hại](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). File này vẫn tự sinh như Time Machine vì gần như không tốn công, nhưng không tính là một phần của SEO.

#### Nội dung

- Mỗi món có đoạn tả viết riêng: món để làm gì, tặng ai, cỡ thật, nhựa gì, khắc được bao nhiêu chữ, giữ thế nào. Không dán một đoạn cho nhiều món.
- Ảnh do shop chụp là lợi thế lớn nhất, vì trang kết quả có nhiều dải ảnh.
- Bài gợi ý chỉ viết khi giúp được khách thật. Bài lời chúc tân gia cho khách chọn một câu rồi khắc thử ngay lên món.
- Trang của dịp đã qua vẫn để đó, ghi ngày mở lại. Năm sau dùng tiếp, không làm trang mới.
- Không tạo hàng loạt trang giống nhau theo tỉnh thành hay theo tên người. Không nhồi từ khóa, không bịa đánh giá.

#### Sau khi lên mạng

1. Xác minh tên miền trong Google Search Console và Bing Webmaster Tools, gửi sitemap.
2. Chạy bài kiểm tra trên tên miền thật: không còn `noindex` ở trang bán hàng, địa chỉ chuẩn đúng tên miền, sitemap và robots mở được. Xem trong Cloudflare có đang tự chèn `robots.txt` khác không.
3. Mỗi tháng xem trang nào được hiện, khách gõ gì, rồi sửa tiêu đề và nội dung theo số thật.
4. Đếm số lần bấm "Nhắn shop" theo từng trang, không kèm tên khách hay nội dung 💡.
5. Quảng cáo Shopping và gian hàng miễn phí của Google chưa dùng được, vì [Google đòi khách phải đặt mua xong ngay trên web](https://support.google.com/merchants/answer/9158778?hl=en).

**Kỳ vọng thật:** Google nói thay đổi có thể mất [từ vài giờ tới vài tháng](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) mới có tác dụng, và tên miền này mới tinh. Dịp 8/3/2027 trông chủ yếu vào Zalo và mạng xã hội. SEO nhắm bảng tên và tân gia trong năm 2027, rồi tới 20/10, 20/11 và Tết 2028 💡. Không ai hứa trước được thứ hạng.

### 5.7 Bảo mật và dữ liệu

- Repo **đang công khai** và thư mục Drive **mở được bằng link**. Không để giá vốn, nhà cung cấp, thông tin khách ở hai nơi này.
- Khách không cần tài khoản, web không lưu tên hay ảnh khách. Trang quản trị chỉ mở cho email của shop qua Cloudflare Access. Khách gửi ảnh thẳng trong Zalo.
- Header bảo mật (CSP, HSTS, `nosniff`) có từ bản đầu, đặt trong `next.config.ts`. CSP phải cho phép mã nội tuyến vì trang là bản dựng sẵn, giống Time Machine. Khóa bí mật đặt bằng lệnh của Cloudflare, không vào git.

---

## 6. Hàng mở web 💡

**Đang hiện trên web (1/1/2027): 8 món.** Mã và thứ tự ghi ở `src/content/mo-ban.json`. Các món còn lại vẫn nằm trong dữ liệu, chỉ ẩn. Thêm mã vào tệp đó là món hiện lại.

| Mã | Món | Dịp chính |
|---|---|---|
| P3-27 | Hộp nam châm khắc tên | Tân gia, Tết |
| P3-24 | Thẻ quà khắc tên | 8/3, Tết, sinh nhật |
| P3-06 | Bình hoa trái tim khắc lời nhắn | 8/3, Valentine |
| P3-01 | Bảng tên để bàn | 8/3, Tết, tân gia |
| P3-21 | Hoa tulip khắc tên | 8/3, Valentine |
| P3-32 | Đánh dấu sách cắt theo tên | Sinh nhật, 8/3 |
| P3-44 | Số nhà nổi khỏi tường | Tân gia |
| P3-28 | Bảng tên cửa nhà | Tân gia, Tết |

In và chụp trước ba món cho 8/3: bình hoa, tulip, thẻ quà. Trang dịp còn dưới ba món thì tự ẩn, nên lúc này ẩn dịp cưới, bàn làm việc và đèn nến.

**Có trong dữ liệu (30/12/2026):** 42 món in từ mẫu trên Printables có giấy phép cho bán và cho sửa, dùng ảnh bản in của chính tác giả, cộng đèn chụp gân đang in thử. Danh sách, giá dự kiến và nguồn nằm ở `src/content/mon.json`. Cả 43 món còn là `demo`: giá, chỗ khắc, số ngày làm là ước lượng.

**Món bán chạy lấy làm chuẩn để chọn (30/12/2026):** ở Việt Nam là móc khóa tên, móc khóa đôi, móc bấm phím ghép tên, que cắm bánh, số bàn tiệc cưới, bảng tên để bàn, chậu cây, hộp tim. Ở nước ngoài là đánh dấu sách, đế trầm, lót ly, khay để đồ, số nhà, giá tai nghe. Kệ máy đọc sách, kệ chìa khóa, quà tốt nghiệp và hình con dê năm Đinh Mùi cũng bán được, nhưng chưa tìm ra mẫu vừa đúng giấy phép vừa có ảnh chụp thật.

**Để một món thành hàng bán được:** mở lại link gốc xem giấy phép, tải tệp, in thử có khắc tên, chụp ảnh, tính lại giá theo giờ in và nhựa, thay ảnh rồi bỏ `demo`. Làm trước 8 món ở trên. Bảng dưới là đề xuất ban đầu, giữ lại để tham khảo, món 3 và món 4 đã thôi, hoa sen để nến và hộp nắp Kumiko thay vào.

| # | Món đề xuất | Giá dự kiến 🧪 | Kiểu khắc | Có điện | Vì sao |
|---|---|---|---|---|---|
| 1 | Bảng tên để bàn, dài 16 cm | 150.000 đến 220.000đ | Chìm hoặc nổi | Không | **Món chính để Google tìm thấy.** Có người tìm quanh năm, không vướng chuyện hợp quy. Quà thầy cô, đồng nghiệp |
| 2 | Đèn chụp gân, rộng 18 cm | 490.000 đến 590.000đ | Xuyên sáng | Có | **Hình ảnh của thương hiệu**, đứng đầu trang chủ |
| 3 | Đèn nhỏ đầu giường, rộng 12 cm | 390.000 đến 450.000đ | Xuyên sáng | Có | Dễ tặng, in nhanh hơn |
| 4 | Khối tên để bàn | 150.000 đến 250.000đ | Nổi | Không | Sinh nhật, phòng làm việc |
| 5 | Chén nến khắc tên | 160.000 đến 220.000đ | Xuyên sáng | Không kèm nến | Chỉ dùng với nến điện tử, vì nhựa mềm khi gặp lửa |
| 6 | Bình hoa khắc lời nhắn | 180.000 đến 300.000đ | Nổi | Không | 8/3, 20/10 |
| 7 | Hộp khắc tên trên nắp | 200.000 đến 280.000đ | Chìm | Không | Đựng trang sức, kỷ vật |
| 8 | Móc khóa tên | 49.000 đến 60.000đ | Nổi | Không | Món làm quen, cũng có người tìm trên Google |
| 9 | Chữ Phúc khắc tên gia đình | 120.000 đến 250.000đ | Nổi | Không | Tết, treo được dịp tân gia, năm sau bán lại được |

### 6.1 Bảng thử chữ xuyên sáng, làm trước tiên

Câu "bật lên, tên bạn hiện ra" là lời hứa lớn nhất của web, nên phải in thử trước khi viết code cho đèn.

- **Ba tấm chữ sẫm:** nhựa trắng sữa, 130 × 130 mm, thành dày 0,8; 1,0 và 1,2 mm. Mỗi tấm có ba dòng "Nguyễn Quỳnh", chữ hoa cao 15 mm, dày thêm 0,8; 1,2 và 1,6 mm ở **mặt trong**. Mặt ngoài phẳng trơn.
- **Một tấm chữ sáng:** thành dày 1,6 mm, chữ khoét từ mặt trong còn 0,8 mm.
- **Tệp in đã có** (29/12/2026): bốn tệp STL ở thư mục Drive của dự án, cách in và cách xem ở `docs/in-thu.md`. Tấm chữ sáng làm thêm hai dòng còn 0,6 và 1,0 mm để so.
- **Vì sao chọn các số này:** thành 0,8 đến 1,2 mm cho ánh sáng đều, khoảng 2 mm thì gần như đặc, hoa văn chênh dưới 1 mm dễ bị ánh sáng nuốt mất ([hướng dẫn của Meshy](https://www.meshy.ai/tutorials/how-to-make-and-print-a-lamp-3d-model), [X3D Studios](https://x3dstudios.com/blog/3d-printed-lamps-guide)).
- **Sau đó in một chụp đèn thật** với số tốt nhất, thử thêm các tên khó: Phượng, Trưởng An, Khắc.
- **Đạt khi:** đứng xa 2 m đọc được tên lúc bật, đứng gần không thấy chữ lúc tắt, dấu không dính nhau, không lộ bóng đèn bên trong.
- **Bật liền 8 giờ:** đo nhiệt mặt trong chụp. PLA bắt đầu mềm khoảng 50 đến 60°C, PETG khoảng 80°C. Trên 45°C thì đổi sang PETG hoặc giảm công suất 💡. Chỉ dùng bóng LED dưới 9 W, cách thành chụp từ 20 mm.

Số tốt nhất ghi lại vào dữ liệu của từng mẫu và sửa `brand/README.md`.

### 6.2 Ảnh cần chụp

- **Đèn:** một tấm lúc tắt, một tấm lúc bật, máy đặt trên chân, không nhúc nhích, khóa nét và khóa sáng. Thêm video 10 giây lúc bật đèn, trên tay, cận bề mặt, hộp quà.
- **Món khác:** ánh sáng ban ngày cạnh cửa sổ, trên mặt gỗ hoặc nền sáng, chữ khắc đọc rõ. Không chụp nền đen. Chính diện, trên tay, trong phòng, cận nét chữ, hộp quà.
- **Ảnh đầu trang chủ:** một món thật mang tên tiếng Việt có dấu, ví dụ Bảo Châu. Chụp ngang, chừa khoảng trống quanh món vì điện thoại và máy tính cắt khác nhau. Web đã có chỗ sẵn, cách khai ở `README.md`.
- **Ảnh để tên khách hiện lên món:** chụp món **chưa có chữ** ở chỗ khắc, chụp ngang, máy nhìn thẳng. Chưa có ảnh này thì hiệu ứng tự tắt. Khi hiện luôn có nhãn "Hình xem thử".
- Ảnh trên web là ảnh của tác giả mẫu và ảnh Unsplash, **phải thay hết** bằng ảnh món của shop trước khi mở bán. Nguồn ghi ở `docs/nguon-anh.md`.

---

## 7. Lộ trình

| Giai đoạn | Thời gian dự kiến 💡 | Claude làm | Chủ shop làm | Xong khi |
|---|---|---|---|---|
| **0. Chốt** | đến 5/1/2027 | Nhận diện ✅, kế hoạch, file in bảng thử | Duyệt kế hoạch, trả lời mục 9, gửi sáu câu ở mục 8.1, chọn tên miền | Có câu trả lời cho câu 1, 2, 3 |
| **1. Nền và ba trang** | 6/1 đến 16/1 | Khung code theo Time Machine, SEO nền có từ ngày đầu, trang chủ, trang dịp, trang món với công cụ gõ tên | In bảng thử, một chụp đèn và **một bảng tên**, chụp ảnh | Tên trên đèn thật giống hình xem thử, bài kiểm tra SEO đều đạt |
| **Bán thử Tết** | nhận đơn đến 25/1 | Ảnh và lời giới thiệu cho 2 đến 3 món **không có điện** | Bán qua tin nhắn | Biết khách hỏi gì, mua gì |
| **Mở sớm cho Google** 💡 | khoảng 25/1 đến 30/1 | Đưa lên năm trang đã xong, có ảnh thật, chưa bán đèn: trang chủ, bảng tên, bài "tân gia nên tặng gì", cách đặt, liên hệ. Gửi sitemap | Đồng ý đưa lên, tên miền, link Zalo | Google đã đọc được các trang này |
| **2. Đủ trang** | 5/1 đến 10/2, nghỉ Tết | Các trang còn lại ✅, thay ảnh, giá, số đo của 8 món, kiểm thử | In và chụp 8 món từ 5/1 đến 25/1, sau đó làm thử 5 đơn với người quen | Không còn món mẫu, không còn ảnh mượn |
| **3. Mở bán** | chậm nhất 15/2 | Đưa bản đủ lên Cloudflare, đo tốc độ, soát danh sách SEO ở mục 5.6 | Link liên hệ, thông tin người bán, tên miền | 8 món đều có ảnh thật và số đo thật, gửi link vào Zalo hiện đúng ảnh, điểm tốc độ điện thoại từ 95 |
| **4. Quản trị** | làm sớm, từ 2/1 | Món, ảnh, dịp, thông tin shop, xem thử, đăng, quay lại bản cũ. Sổ đơn để sau | Bật cửa đăng nhập và nút đăng trên Cloudflare theo README, tự thêm một món | Thêm hàng không cần sửa code hay file |
| **5. Mở rộng** | theo số liệu | Trang 20/10, 20/11 và Tết 2028 làm trước dịp hai đến ba tháng, tìm quà, đơn số lượng, thanh toán | Chọn theo nhu cầu thật | Có số trước và sau |

**Nếu tới 15/2 vẫn chưa rõ quy định cho đèn:** web vẫn mở đúng hẹn với các món không có điện. Đầu trang vốn đã là món không có điện, đèn mở bán sau.

**Nếu chưa mở sớm được** vì chưa có ảnh thật hoặc tên miền thì bỏ bước đó, các mốc khác giữ nguyên.

**Cách làm việc:** mỗi việc một nhánh và PR, `main` luôn là bản chạy được. **Commit, push, deploy khi chủ shop đồng ý.** Sửa trên máy chủ shop thì đọc bản mới nhất trước, không ghi đè.

---

## 8. Rủi ro và pháp lý

| Mức | Rủi ro | Cách xử lý |
|---|---|---|
| Cao | Đèn LED phải hợp quy trước khi bán | Mục 8.1 |
| Cao | Tên không hiện rõ, hoặc hiện cả lúc tắt | In bảng thử ở mục 6.1 trước khi hứa với khách |
| Cao | Chưa có món thật và ảnh thật | In ngay ở giai đoạn 1, không đợi web xong |
| Thấp | Web thành nền tảng phải thông báo nếu cho đặt hàng ngay trên web. Theo Luật Thương mại điện tử 122/2025/QH15 (khoản 8 Điều 3, khoản 1 Điều 14), nghĩa vụ này gắn với chức năng giao kết hợp đồng ngay trên nền tảng ([bài tóm tắt](https://luatphongdang.vn/website-nao-phai-dang-ky-voi-bo-cong-thuong/)) | Chủ shop đã đọc luật và chốt không cần đăng ký (30/12/2026). Web chỉ mở kênh chat, không nhận đơn, không xác nhận đơn, không thu tiền. Thêm giỏ hàng hay thanh toán ở giai đoạn 5 thì phải làm thông báo trước |
| Vừa | Chụp đèn nóng, biến dạng | Chỉ LED, dưới 9 W, thử bật liền 8 giờ |
| Vừa | Dấu tiếng Việt mảnh hoặc dính nhau | Bản phông dày nét, tách dấu, thử với bộ tên khó |
| Vừa | Ảnh nền tối nhìn bẩn trên màn hình kém | Xem trên điện thoại rẻ tiền, giữ chi tiết ở vùng tối, chữ không đè lên chỗ sáng |
| Vừa | Màu và bề mặt khác hình xem thử | Ảnh cận bề mặt, ảnh cuộn nhựa, khách duyệt, gửi ảnh món thật trước khi giao |
| Vừa | Tên "khac" không dấu khó tìm | Tên miền ghép, tiêu đề ghi kèm ngành |
| Vừa | Web chạy tốt nhưng Google không đọc được. Time Machine từng lên mạng với `noindex` và địa chỉ `localhost` | Thiếu `SITE_URL` thì build dừng, sau mỗi lần đưa lên chạy bài kiểm tra ở mục 5.6 |
| Vừa | Tên miền mới cần thời gian, SEO khó kịp dịp 8/3/2027 | Mở sớm vài trang. Đơn 8/3 trông vào Zalo và mạng xã hội |
| Thấp | Cloudflare hướng dự án mới sang vinext, OpenNext có thể chậm cập nhật về sau | Code theo chuẩn Next.js, xem bản mới mỗi tháng (mục 5.2) |

### 8.1 Đèn LED và quy chuẩn hợp quy

**Điều đã đọc.** [Thông tư 56/2025/TT-BKHCN](https://vanban.org/van-ban/thong-tu-56-2025-tt-bkhcn-quy-chuan-ky-thuat-quoc-gia-an-toan-tuong-thich-dien) ban hành quy chuẩn QCVN 19:2025/BKHCN cho sản phẩm chiếu sáng bằng LED. Từ 1/6/2026, quy chuẩn đã áp dụng cho mọi sản phẩm trong Phụ lục A, trừ mã HS 9405.11.99. Từ 1/1/2027 áp dụng cho tất cả. Phụ lục A có nhóm "Đèn LED thông dụng di động", tức đèn dời chỗ được khi đang nối nguồn, và văn bản lấy đèn bàn làm ví dụ ([toàn văn](https://thuvienphapluat.vn/van-ban/Linh-vuc-khac/Thong-tu-56-2025-TT-BKHCN-Quy-chuan-quoc-gia-an-toan-dien-tu-san-pham-chieu-sang-bang-cong-nghe-LED-688184.aspx)). Quy định áp dụng cho cả tổ chức và cá nhân sản xuất, lắp ráp, nhập khẩu, kinh doanh.

**Chỗ chưa rõ.** Mục 1.3.10 lại nêu "đèn trang trí" làm ví dụ cho đèn dùng vào mục đích đặc biệt, tức không phải đèn thông dụng. Đèn khắc tên thuộc bên nào thì phải hỏi, không tự suy ra được.

**Phải làm gì nếu thuộc nhóm đèn thông dụng:** thử mẫu ở phòng thử nghiệm được chỉ định, lấy giấy chứng nhận hợp quy (hạn tối đa 3 năm), công bố hợp quy, gắn dấu CR và nhãn hàng hóa.

**Ba hướng đi** 💡

| Hướng | Cách làm | Được | Mất |
|---|---|---|---|
| **A. Bán chụp rời** | Shop chỉ in và bán chụp đèn. Khách lắp vào đế đã có dấu CR | Nhanh, rẻ nhất | Khách phải có đế, trải nghiệm kém trọn vẹn |
| **B. Đế mua sẵn** | Mua đế đèn đã chứng nhận, thay chụp của shop | Khách nhận đèn hoàn chỉnh | Chưa rõ giấy còn giá trị khi đổi chụp |
| **C. Chứng nhận riêng** | Chứng nhận một họ đèn của shop | Chắc chắn nhất, ghi được lên web | Tốn tiền và thời gian, chưa có báo giá |

**Đề xuất:** in thử và chụp ảnh ngay, song song gửi câu hỏi. **Chỉ bán đèn khi đã có câu trả lời bằng văn bản.** Dù đi hướng nào, thiết kế **một lõi điện dùng chung cho mọi mẫu đèn**. Phụ lục B cho phép các đèn cùng cấu tạo và linh kiện điện, chỉ khác cỡ, màu, hình dáng, nằm chung một họ và chỉ thử một hoặc vài mẫu đại diện.

**Sáu câu cần hỏi** Quatest 1, Quatest 3 hoặc cơ quan tiêu chuẩn đo lường chất lượng của tỉnh:

1. Đèn để bàn có khắc tên, bán làm quà trang trí, là "đèn LED thông dụng di động" hay là "đèn trang trí" nằm ngoài quy chuẩn?
2. Chụp đèn in 3D bán rời, không kèm phần điện, có phải chứng nhận hợp quy không?
3. Đèn dùng đui E27 và bóng LED có dấu CR mua sẵn thì phần còn lại có phải chứng nhận không?
4. Đèn chạy 5 V qua cổng USB, hoặc chạy pin, có thuộc nhóm này không?
5. Mua đế đèn đã có dấu CR rồi thay chụp thì giấy chứng nhận còn giá trị không?
6. Nhiều mẫu chụp dùng chung một lõi điện thì phải thử mấy mẫu, phí bao nhiêu, mất bao lâu?

Phần này là đọc văn bản và tóm lại, **không phải ý kiến pháp lý**.

---

## 9. Câu hỏi còn mở

| # | Câu hỏi | Nếu chưa trả lời, làm theo | Cần trước |
|---|---|---|---|
| 1 | Kế hoạch này đã ổn chưa, cần sửa gì? | ✅ Đã duyệt ngày 29/12/2026 | |
| 2 | ~~Tự in hay đặt xưởng?~~ Đã chốt 30/12: đặt ngoài để thử trước. Còn lại: chọn nơi in lâu dài sau đợt thử | Giả định in FDM, khổ 256 mm | Giai đoạn 1 |
| 3 | Đã có món nào in sẵn chưa, có đèn nào chưa? | Bình hoa, tulip, thẻ quà trước, rồi năm món còn lại ở mục 6 | Giai đoạn 1 |
| 4 | Đi hướng A, B hay C với đèn? | Hỏi trước, chưa bán đèn | Bán chiếc đèn đầu tiên |
| 5 | Chọn tên miền ghép nào? (29/12: chưa có) Chọn theo dễ nhớ, vì Google nói từ khóa trong tên miền [gần như không giúp xếp hạng](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | Dùng địa chỉ tạm của Cloudflare, chưa cho lên Google | Mở sớm |
| 6 | Link Zalo, Facebook, Instagram, Telegram? (29/12: chưa có Zalo) | Nút chép tin, ghi "đang cập nhật" | Mở web |
| 6b | Tên người bán, địa chỉ, mã số thuế? | Web ghi "đang cập nhật". Thiếu thì bản thật không build được | Mở web |
| 7 | Ngân sách cho tên miền, chụp ảnh, bao bì, thử nghiệm đèn? | Dùng gói miễn phí của Cloudflare | Mở web |
| 8 | Repo để công khai hay riêng tư? | Giữ công khai, không để dữ liệu nhạy cảm. Đề xuất chuyển riêng tư, vì kế hoạch có định hướng giá 💡 | Lần đẩy code đầu |
| 9 | Có cần tiếng Anh ngay không? | ✅ Có, chủ shop yêu cầu 29/12/2026, đã làm | Xong |
| 10 | Khách có tới xem hoặc nhận hàng trực tiếp được không, ở đâu, giờ nào? | Chưa tạo hồ sơ trên Google Maps, vì [Google chỉ nhận nơi có gặp khách trực tiếp](https://support.google.com/business/answer/13763036) | Mở web |
| 11 | Có đồng ý mở sớm vài trang cho Google không? | Chuẩn bị sẵn, chưa đưa lên | Cuối tháng 1 |

---

## 10. Công cụ dùng khi làm

- **Giao diện:** `frontend-design`, `web-design-guidelines`, cùng năm skill đã dùng để dựng bộ nhận diện: `design-taste-frontend`, `taste-copywriting`, `impeccable`, `emil-design-eng`, `mobile-native`. Muốn đưa năm skill này vào repo thì soát giấy phép từng cái trước ❓.
- **Nền:** tài liệu đi kèm bản Next.js đang cài (`node_modules/next/dist/docs/`), `vercel-react-best-practices`, `workers-best-practices`.
- **Luật** (giới hạn chữ, giá, mã đối chiếu): `test-driven-development`.
- **Trước khi mở web:** `web-perf`, `security-review`.
- **Viết riêng khi có món thật đầu tiên:** `up-san-pham`, `mo-chu-de`.

---

### Nhật ký thay đổi

- **Làm trang quản trị sớm (2/1/2027):** chủ shop muốn có trang quản trị ngay khi phần khách xem đã xong, không đợi sau 8/3, và chọn phần quản lý web trước, sổ đơn để sau. Nội dung và ảnh lưu trong một Durable Object thay cho D1 và R2, vì không phải tạo kho riêng và không đụng tới quyền của mã build. Bấm Đăng thì Cloudflare dựng lại web, trang khách vẫn là trang tĩnh. Ẩn một món thì bài gợi ý tự bỏ món đó, ảnh bìa tự đổi sang ảnh khác, build không còn dừng vì việc này. Lý do ở ADR-005, cách bật ở README.
- **Mở bán với 8 món, dời mốc lên 15/2 (1/1/2027):** web chỉ hiện 8 món ghi ở `src/content/mo-ban.json`, món khác ẩn chứ không xóa. Địa chỉ của món và dịp đang ẩn chuyển hướng **tạm thời** về trang tất cả món, để lúc mở lại địa chỉ cũ chạy như trước. Bài viết hay ảnh bìa còn nhắc món ẩn thì build dừng. Trang tân gia, Tết, Valentine, 8/3, sinh nhật và hai bài gợi ý viết lại theo 8 món. Trang làm riêng và hai món móc khóa không còn nhắm từ khóa "in 3D theo yêu cầu" và "móc khóa chữ cái", địa chỉ giữ nguyên. Thêm khối người bán ở chân trang và trang Liên hệ, bản `production` thiếu tên, địa chỉ hoặc mã số thuế thì build dừng. Thêm chỗ cho ảnh đầu trang thật và hiệu ứng tên hiện trên ảnh món, cả hai chỉ nhận ảnh shop tự chụp. Chưa làm giỏ hàng, chưa bán đèn.
- **Món bán chạy, trang đồ cưới và chính sách chính thức (30/12/2026):** chủ shop giao tự chọn món theo thị trường và tự chốt chính sách theo các web đã nghiên cứu. Thêm 18 món có ảnh bản in thật, bỏ thẻ quà viền hoa vì trùng với thẻ quà khắc tên (địa chỉ cũ chuyển hướng), thêm trang dịp `/chu-de/cuoi` và hai màu nhựa xanh men ngọc, hồng đất. Chính sách không còn là bản nháp: cọc 50% sau khi duyệt hình, phần còn lại trả sau khi xem ảnh món thật và trước khi gửi; sửa hình miễn phí 2 lần; hủy trước khi in thì hoàn đủ cọc; báo lỗi trong 7 ngày, khách chọn in lại hoặc hoàn tiền, shop chịu phí gửi hai chiều; bảo hành lỗi in 30 ngày; món không khắc tên được đổi trả trong 7 ngày; trả lời tin nhắn trong 24 giờ; hoàn tiền trong 7 ngày làm việc; giao 2 đến 5 ngày; hàng thất lạc thì in lại hoặc hoàn đủ. Các con số nằm ở `dieu-khoan.json`. Link kênh chat và tên miền chủ shop tự gắn sau.
- **Đặt ngoài in thử (30/12/2026):** chủ shop chọn đặt xưởng hoặc hợp tác với người có máy in để thử trước, chưa tự in. Đợt một gồm thẻ quà, móc khóa, bảng tên cửa nhà và mặt tên chữ Phúc, đều hai màu và đổi màu một lần theo độ cao để máy một màu cũng in được. Tên nơi in và báo giá không ghi ở đây.
- **Bỏ việc hỏi Bộ Công Thương (30/12/2026):** chủ shop đã đọc luật, web chỉ dẫn khách sang kênh chat nên không phải thông báo. Đối chiếu lại định nghĩa thì đúng vậy. Ranh giới cần giữ ghi ở mục 8.
- **Ba trang dịp chỉ nói món lẻ (29/12/2026):** chủ shop chọn giữ trang 8/3, Valentine, sinh nhật và đổi nội dung, không bán hộp quà gói sẵn. Tiêu đề và mô tả nêu tên món cụ thể thay cho từ khóa quà chung. Địa chỉ trang, món và mốc mở web trước 28/2/2027 giữ nguyên. Ảnh gợi ý cùng dịp ở trang món không còn tải trước.
- **Trang về chúng tôi và kiểm tra web (29/12/2026):** thêm `/ve-chung-toi` và `/en/ve-chung-toi`, chỉ viết điều web và chính sách đã có, không tự đặt chuyện về người làm hay số năm. Câu chuyện của tên nằm trong `brand/brand.json`. Đo bằng Lighthouse trên máy thử, giả lập điện thoại: trang chủ từ 94 lên 99 điểm, trang tất cả món từ 94 lên 99 (ảnh chính hiện sau 2,9 xuống 1,5 giây), trang dịp Tết từ 94 lên 99 (3,0 xuống 1,6 giây), nhờ tải trước ảnh món đầu tiên. Bảo mật: thêm hai tiêu đề bảo vệ, nâng một thư viện phụ, `npm audit` từ 4 cảnh báo về 0. Hiển thị: nút nhắn shop không còn xuống dòng ở 320 px, ảnh đầu trang không chiếm hết màn hình khi xoay ngang.
- **Đổi màu và ảnh (29/12/2026):** chủ shop thấy đen đỏ trông ma mị và chữ khắc dựng máy xấu. Web chuyển sang nền sáng, màu chính là men ngọc, giao diện tối vẫn còn nhưng khách phải tự chọn. Bỏ hẳn chữ vẽ trên chụp đèn và phiến khắc WebGL, thay bằng ảnh chụp món thật có tên. Gõ tên vẫn thấy ngay kiểu chữ, độ dài và màu nhựa trên một mẫu phẳng. Mã trang nhẹ đi vì không còn bộ dựng hình. Thêm năm món có ảnh chụp thật đã in tên: thẻ quà khắc tên, thẻ quà viền hoa, thẻ tên thú cưng, hộp nam châm, bảng tên cửa nhà. Ảnh đầu trang chủ là thẻ quà khắc tên.
- **Tiếng Anh (29/12/2026):** mọi trang có thêm bản tiếng Anh ở `/en`, mặc định vẫn là tiếng Việt, địa chỉ cũ giữ nguyên. Nút đổi ở đầu trang, trong thực đơn điện thoại và chân trang, mở đúng trang đang xem và giữ tên đã gõ. Lời nhắn gửi shop từ bản tiếng Anh cũng viết bằng tiếng Anh. Giá, số ngày, ảnh chỉ khai một lần ở bản tiếng Việt. Lý do chọn cách làm ở ADR-004.
- **Giao diện sáng tối (29/12/2026):** thêm nút đổi trên đầu trang, mặc định là tối vì đó là bảng màu gốc của thương hiệu. Bản sáng dùng bảng Giấy ngà. Lựa chọn nhớ trên máy khách, đặt trước khi trang hiện nên không nháy màu. Các trang để đọc trước đây luôn nền ngà, nay theo giao diện khách chọn. Cảnh đèn, trang dịp nền đỏ và chân trang giữ nguyên ở cả hai. Màu viền đậm của bảng Giấy ngà sẫm hơn một chút cho đủ 3:1.
- **Món thật (29/12/2026):** thay hàng mẫu bằng 20 món in từ mẫu trên Printables, chỉ nhận giấy phép cho bán và cho sửa. Mỗi món ghi tác giả, link gốc, giấy phép, và có trang `/nguon-mau` gom lại. Ảnh là ảnh bản in của tác giả, có nhãn, chưa có phần khắc tên. Trang dịp "Đèn" thành "Đèn và nến" vì đã đủ món. Địa chỉ `/mon/khoi-ten-de-ban` và `/mon/den-dau-giuong` chuyển hướng sang món gần nhất. Giá vẫn là ước lượng nên web vẫn chặn Google.
- **Bản xem thử trên mạng (29/12/2026):** web chạy ở địa chỉ `workers.dev`, chặn Google. Gộp vào `main` thì Cloudflare tự đưa web lên. Nhánh chưa gộp được dựng thử, và thiếu biến thì tự dùng giá trị tạm. Bản của `main` thiếu biến vẫn dừng.
- **Giai đoạn 2, phần trang (29/12/2026):** thêm cách đặt, hỏi đáp, liên hệ, làm riêng, danh sách đã lưu, bốn trang chính sách và hai bài gợi ý. Danh sách chỉ nằm trên máy khách, nhiều nhất 12 món. Các mức cọc, báo lỗi, sửa hình, giao hàng và hủy đơn là **bản nháp**, trang ghi rõ như vậy và chưa cho lên Google tới khi chủ shop xác nhận (`demo` trong `dieu-khoan.json`). JavaScript cả trang khoảng 174 KB nén. Còn chờ chủ shop: xác nhận chính sách, ảnh món thật, link liên hệ, nội dung trang về chúng tôi.
- **Giai đoạn 1, phần code (29/12/2026):** xong khung web, trang chủ, trang tất cả món, 9 trang món, 6 trang dịp, link xem thử, sitemap, robots, bộ kiểm SEO và kiểm trình duyệt. Đo trên máy, trang chủ bản điện thoại: JavaScript 165 KB nén, tổng tải lần đầu khoảng 440 KB, không xê dịch bố cục. Trang chỉ đọc dữ liệu ở tầng `app/`. Thêm `monDau` để chọn món đứng đầu từng dịp. Còn chờ chủ shop: bảng thử in thật, ảnh món thật, link liên hệ.
- **Tệp in thử (29/12/2026):** có bốn tệp STL cho bảng thử chữ xuyên sáng và cách in ở `docs/in-thu.md`. Tấm chữ sáng thêm hai dòng còn 0,6 và 1,0 mm để so. Chưa in, nên các số ở mục 6.1 vẫn là dự kiến.
- **v0.3 (29/12/2026):** chủ shop chốt Next.js và OpenNext như Time Machine, và yêu cầu tối ưu SEO, tối ưu mọi thiết bị, làm cho điện thoại trước. Kế hoạch được duyệt. Đổi techstack, kiến trúc tầng, ghi kết quả chạy thử và bảy điều phải giữ. Viết lại mục SEO theo lượng tìm kiếm thật: bảng tên lên món đầu tiên, thêm bài gợi ý, thêm bước mở sớm cho Google. Thêm ADR-001, ADR-002.
- **v0.2 (29/12/2026):** chủ shop chọn bộ nhận diện Khắc. Viết lại theo đèn và đồ khắc tên: hồ sơ kinh doanh, thương hiệu, trang chủ, công cụ gõ tên, hàng mở web, lộ trình. Thêm bảng thử chữ xuyên sáng, cách làm dày nét chữ, quy định hợp quy cho đèn LED, giá đèn đang bán. Bỏ GSAP và trang tìm quà khỏi bản đầu. Hai hướng cũ Ra Hình và Tập viết không dùng nữa.
- **v0.1 (29/12/2026):** bản đầu, viết từ nghiên cứu ngày 28/12 và kinh nghiệm bốn dự án trước. Tạm chọn tên Ra Hình, tra nhãn hiệu nhanh, vẽ bộ logo, chọn vinext.
