# RA HÌNH (tên tạm): KẾ HOẠCH WEBSITE QUÀ IN 3D THEO CHỦ ĐỀ (v0.1)

> Cập nhật: 29/12/2026 · Trạng thái: **bản nháp đầu, chờ chủ shop duyệt. Chưa có dòng code nào.**
>
> **Chủ shop đã nói:** web in 3D thứ hai, style, logo và nhận diện mới hoàn toàn · trưng bày, khách nhắn tin để chốt, có cá nhân hóa · đổi sản phẩm và bộ hàng dễ dàng, ví dụ đồ Tết · sửa được nhược điểm của web khác · tên phải dễ nhớ và sau này thay được · repo `github.com/DungTriNguyen/personal-3d`, máy `D:\personal-3d`, tài liệu trên Google Drive.
>
> **Claude tạm chọn vì chủ shop nhờ đề xuất:** tên **Ra Hình**, phong cách "nét vẽ thành khối". Đổi lúc nào cũng được, mục 2.5 ghi cách đổi.
>
> Ký hiệu: ✅ đã chốt hoặc đã kiểm chứng · 💡 đề xuất của Claude, chờ duyệt · ❓ cần chủ shop trả lời · 🧪 dữ liệu mẫu, phải thay trước khi mở bán

File này là **bản kế hoạch duy nhất**. Mọi thay đổi sửa vào đây và ghi ở nhật ký cuối file.

---

## 0. Tóm tắt

- **Website làm gì:** tiệm quà in 3D làm riêng. Khách chọn chủ đề hoặc người nhận, gõ tên, xem trước món của mình, rồi gửi thiết kế qua Zalo hoặc Messenger để chốt.
- **Lời hứa:** "Thấy sao, nhận vậy". Mẫu nào cũng có ảnh món thật cạnh bản xem trước, có kích thước, và khách duyệt mẫu trước khi in.
- **Vì sao khác:** nhiều web Việt đã có xem trước. Trong các web đã mở, chưa web nào nối đủ bốn việc: xem trước, ảnh món thật, khách duyệt, rồi mới làm.
- **Xương sống là chủ đề.** Mỗi chủ đề (Tết, Valentine, quà cho bé...) là một bộ hàng có màu, biểu tượng và ảnh riêng. Mở chủ đề mới là thêm dữ liệu, không sửa code.
- **Công nghệ:** React 19, TypeScript, Tailwind 4, vinext trên Cloudflare Workers. Dữ liệu đọc từ file trước, chuyển sang D1 khi có trang quản trị.
- **Mốc:** mở web trước **8/3/2027**. Tết 6/2/2027 chỉ bán thử vài món nhỏ qua tin nhắn.
- **Việc khó nhất không phải code** mà là có 8 đến 12 món in thật, chụp đẹp.

### Kế thừa gì từ các dự án trước

| Dự án | Dùng lại | Làm khác |
|---|---|---|
| **Dozu** | Nhắn tin thay giỏ hàng, tin nhắn soạn sẵn, link giữ lựa chọn, bộ sưu tập theo mùa, dấu `demo` chặn Google, bài học `SITE_URL` | Nhận diện mới hoàn toàn. Cá nhân hóa là việc chính chứ không phải dịch vụ thêm. Chỉ in 3D, không POD |
| **Lavish Time** | Bộ công nghệ vinext, oxlint, cấu hình Workers | Không thanh toán, không ship quốc tế |
| **Time Machine** | Kiến trúc tầng, lớp dữ liệu đổi được nguồn, ADR | Ít trang hơn |
| **Pega** | Design token, tài liệu trong repo, danh sách kiểm tra | Không dùng form nhiều bước |

Không sửa code của bốn dự án trên.

---

## 1. Hồ sơ kinh doanh

| Mục | Nội dung |
|---|---|
| Tên | Ra Hình 💡 (tạm) |
| Khách chính | Người mua quà 18 đến 35 tuổi 💡 |
| Khách phụ | Cha mẹ mua đồ có tên cho bé; lớp, quán, công ty đặt số lượng nhỏ 💡 |
| Thị trường | Trong nước 💡 |
| Giá | Nhóm chính 150.000 đến 450.000đ; móc khóa là món làm quen 💡 |
| Kênh chốt | Zalo, Messenger là chính; Instagram, Telegram là phụ 💡 (link ❓) |
| Giỏ hàng, thanh toán | Chưa có 💡 |
| Tự in hay đặt xưởng | ❓ |
| Không đưa lên web, repo, Drive | Giá vốn, lợi nhuận, nhà cung cấp, thông tin khách |

### 1.1 Luồng mua

```
Chọn chủ đề hoặc người nhận → chọn mẫu → gõ tên, chọn màu → xem trước
→ "Gửi qua Zalo" (web chép sẵn nội dung, link và mã đối chiếu)
→ shop gửi lại hình duyệt và ngày giao → khách đồng ý, đặt cọc
→ in → shop gửi ảnh món thật → giao
```

### 1.2 Chính sách đề xuất 💡 ❓

Lấy khung của Dozu, chủ shop chỉnh con số sau. Các số nằm trong một file `terms.json`.

| Mục | Đề xuất |
|---|---|
| Hàng lỗi, sai bản đã duyệt | Báo trong 7 ngày, làm lại hoặc hoàn tiền, shop trả phí giao |
| Đổi ý với món có tên | Không nhận lại |
| Đặt cọc món làm riêng | 50% |
| Sửa thiết kế trước khi in | Miễn phí 2 lần |
| Thời gian làm | Ghi theo từng mẫu, chỉ ghi số đã làm được thật |

### 1.3 Quy tắc lời nói ✅

- Không bịa đánh giá, số đã bán, đếm ngược hay giá gốc gạch ngang.
- Bản xem trước ghi rõ "Bản xem trước", ảnh thật ghi "Ảnh món thật".
- Mẫu nào cũng ghi giá hoặc giá "từ". Không để trống chữ "Liên hệ".
- Không nhận nhân vật, logo khi khách không có quyền.

---

## 2. Thương hiệu

### 2.1 Tên 💡

| Tên | Vì sao | Điểm yếu | Tên miền ngày 28/12 | Nhãn hiệu |
|---|---|---|---|---|
| **Ra Hình** (đề xuất) | Nói đúng việc: ý của khách ra hình thành món thật. Hai tiếng, dễ đọc, không khóa vào loại hàng nào | Là cụm từ thường dùng, lúc đầu khó lên đầu Google | `rahinh.vn`, `.com` chưa ai đăng ký | Chưa thấy trùng |
| Món Mình | Gần gũi, rõ ý "của riêng mình" | Dễ nhầm với quán ăn. Đã có nhiều nhãn "Minh Minh" | `monminh.vn`, `.com` chưa ai đăng ký | Chưa thấy trùng cả cụm |
| Mùa Nào | Hợp cách bán theo mùa | Viết không dấu dễ đọc sai. Đã có vài nhãn "Mùa" | `muanao.vn`, `.com` chưa ai đăng ký | Chưa thấy trùng cả cụm |

- **Cách tra nhãn hiệu:** tìm cả cụm trong [kho nhãn hiệu của WIPO](https://branddb.wipo.int/), phần dữ liệu Việt Nam, đêm 29/12/2026. Trong 30 kết quả gần nhất, tên giống "Ra Hình" nhất là **DAHINH** ở nhóm 6 và nhóm 35 (nhóm 35 đã qua ngày hết hạn 12/06/2024 theo hồ sơ, nhưng kho vẫn ghi trạng thái đã đăng ký).
- Đây là tra nhanh, **không thay ý kiến pháp lý**. Trước khi in bao bì nên nhờ đơn vị sở hữu trí tuệ tra lại các nhóm 16, 20, 28, 35.
- Tên shop trên Facebook, TikTok, Shopee chưa tra được bằng máy, chủ shop gõ thử giúp ❓.

### 2.2 Phong cách "nét vẽ thành khối"

- Ý tưởng chung cho logo, công cụ và hiệu ứng: bắt đầu là nét viền, chọn xong thì đầy lên từng lớp.
- Tránh kiểu nhiều web in 3D Việt đang dùng: nền kem, viền đen dày, chữ tròn, màu vàng. Tránh đỏ và xanh trời của Dozu.

### 2.3 Màu

| Vai trò | Nền sáng | Nền tối 💡 |
|---|---|---|
| Nền trang | xám khói `#e6e7e4` | `#241024` |
| Mặt thẻ | `#ffffff` | `#3a1a3a` |
| Chữ chính | tím mận `#3a1a3a` | `#e6e7e4` |
| Chữ phụ | `#6f5a6f` | `#bda9bd` |
| Điểm nhấn | theo chủ đề, mặc định xanh nõn `#a4dc3f` | như nền sáng |

- Điểm nhấn theo chủ đề: Tết `#ffc629`, Valentine `#ff8fb0`, Trung thu `#ff8a3d`. Chữ tím mận trên cả bốn màu này đều đạt tương phản trên 6:1.
- Điểm nhấn chỉ làm nền nút, mảng màu, biểu tượng. **Không dùng làm màu chữ** trên nền sáng, vì quá nhạt.

### 2.4 Chữ và logo

- **Tiêu đề:** Epilogue 800. **Nội dung:** Be Vietnam Pro 400 và 600. Cả hai có đủ dấu tiếng Việt, giấy phép mở, lưu cùng web.
- **Logo chữ:** từ đầu là nét viền, từ sau là khối đặc. Rộng tối thiểu 100 px.
- **Biểu tượng:** chữ "r" có các lớp in xếp bên dưới. Chữ này thay được bằng hoa mai, trái tim, ngôi sao theo mùa, hoặc **chữ cái đầu tên của khách** trên thiệp và ảnh duyệt mẫu.
- File SVG nằm trong `brand/logo/`: logo, bản nền tối, biểu tượng, một màu, ảnh đại diện, biểu tượng trình duyệt, ba bản theo mùa.

### 2.5 Đổi tên sau này

1. Sửa `brand/brand.json` (tên, chữ cái, màu), chạy `python brand/make_logo.py brand/brand.json brand/logo`. Cả bộ logo tự vẽ lại.
2. Trong web, tên, khẩu hiệu, tên miền và link liên hệ chỉ nằm ở `src/config/brand.ts`. Có bài kiểm tra chặn việc viết cứng tên shop ở chỗ khác.
3. Repo, Worker và mã sản phẩm **không mang tên thương hiệu**: repo `personal-3d`, mã `P3-01`. Đổi tên không làm hỏng link hay đơn cũ.
4. Phần phải làm lại bằng tay: tên miền, trang mạng xã hội, bao bì. Vì vậy chốt tên **trước khi mua tên miền và in bao bì**.

---

## 3. Nghiên cứu rút ra gì

Báo cáo đầy đủ và bảng giá nằm cùng thư mục Drive.

| Nhược điểm hay gặp | Web này làm thế nào | Kiểm bằng cách nào |
|---|---|---|
| Xem trước nhưng không có ảnh món đã in | Mẫu chỉ được hiện khi có ít nhất 1 ảnh thật và ngày in thử | Dữ liệu thiếu thì build dừng |
| Gõ tên vào ô ghi chú | Ô tên riêng, báo ngay khi quá dài hoặc có ký tự không in được | Bài kiểm tra với tên có dấu |
| Quá nhiều lựa chọn | Tối đa 3 bước: tên, màu, kiểu. Có sẵn 4 cách phối đẹp | Duyệt ở mỗi mẫu |
| Nút nổi che nội dung trên điện thoại | Một thanh liên hệ ở đáy, không cửa sổ bật lên | Xem ở 360 px |
| "Liên hệ" thay cho giá | Luôn có giá và điều làm giá đổi | Dữ liệu bắt buộc có giá |
| Số bán, sao, đếm ngược khó tin | Không có thì không hiện | Không có trường dữ liệu cho số bán |
| Mục trống, chữ mẫu còn sót | Chủ đề dưới 3 món tự ẩn | Bài kiểm tra |
| Nhân vật có bản quyền | Mỗi mẫu ghi nguồn thiết kế và quyền bán | Dữ liệu bắt buộc, chỉ dùng nội bộ |

---

## 4. Sitemap

```
/                        Trang chủ
/chu-de/[slug]           Một chủ đề: Tết, Valentine, quà cho bé...
/qua-tang                Tìm quà theo người nhận, dịp, ngân sách
/mon/[slug]              Chi tiết món, có bộ thiết kế ngay trên trang
/xem/[slug]?...          Link thiết kế để gửi shop hoặc bạn bè, không cho Google đọc
/lam-rieng               Yêu cầu chưa có mẫu
/cach-dat                Các bước, thời gian, hạn đặt từng dịp
/ve-chung-toi            Ai làm, làm thế nào ❓
/chinh-sach/[slug]       Mua hàng, giao hàng, đổi trả, dữ liệu
/lien-he
/quan-tri                Giai đoạn 4
```

Bản đầu chỉ tiếng Việt 💡. Chữ vẫn gom vào một nơi để thêm tiếng Anh sau.

### 4.1 Trang chủ

1. **Mở đầu là công cụ thật:** ô "Gõ tên người nhận", món trên màn hình đổi theo ngay. Dùng được trước khi cuộn, không cần tài khoản.
2. **Chủ đề đang mở**, ảnh lớn, hạn đặt để kịp ngày.
3. **Tặng ai?** Người yêu, bạn thân, cha mẹ, thầy cô, em bé, đồng nghiệp.
4. **Từ bản xem trước đến món thật:** cặp ảnh thật, kéo để so.
5. **Bốn bước đặt.**
6. **Câu hỏi hay gặp** và liên hệ.

Không có mục đánh giá cho tới khi có đánh giá thật.

### 4.2 Trang món

Ảnh thật và bản xem trước · tên, giá · 3 bước thiết kế · kích thước cạnh vật quen thuộc (thẻ ATM, bàn tay) · số ngày làm · nút gửi thiết kế · chất liệu, cách giữ, giới hạn (nóng, va đập) · món cùng chủ đề.

### 4.3 Bộ thiết kế

| Phần | Cách làm |
|---|---|
| Xem trước | Hình phẳng nhiều lớp (SVG), cùng kiểu vẽ với logo. Nhẹ, chạy tốt trên điện thoại yếu |
| Chữ | Chuyển thành đường nét từ font có đủ dấu. Font nào in dấu bị gãy thì bỏ khỏi danh sách |
| Giới hạn | Số ký tự và bề rộng theo từng mẫu; báo ngay dưới ô nhập |
| Màu | Chỉ các màu nhựa đang có, ảnh cuộn nhựa thật khi chụp được |
| Lưu | Nằm trên link và trong máy khách. Web không lưu tên khách lên máy chủ |
| Xoay 3D | Giai đoạn 5, chỉ cho mẫu thật sự cần |

**Gửi thiết kế:** tin nhắn gồm tên món, mã món, tên in, màu, kiểu, giá, link và **mã đối chiếu 4 ký tự**. Mã được tính từ chính các lựa chọn, nên hai bên nhìn mã là biết có đang nói về cùng một bản hay không. Khách đổi một chữ thì mã đổi.

- Zalo không điền sẵn tin được, nên web chép sẵn rồi nhắc khách dán. Messenger có thể điền sẵn. Dozu đã làm cách này.
- **Xuất cho người in 💡:** từ link thiết kế, shop tải được file SVG đúng kích thước để dựng khối. Bớt gõ lại, bớt sai tên.

---

## 5. Kỹ thuật

### 5.1 Techstack 💡 (phiên bản mới nhất ngày 29/12/2026, khóa lại khi khởi tạo)

| Lớp | Công nghệ | Lý do |
|---|---|---|
| Khung | **vinext 1.4.9**, React 19.3.1, App Router | Xem 5.2 |
| Ngôn ngữ | TypeScript 7.1, strict | Bắt lỗi trước khi chạy |
| Giao diện | Tailwind CSS 4.3, biến màu theo chủ đề | Đổi chủ đề là đổi một biến |
| Kiểm dữ liệu | Zod 4, chạy lúc build | Thiếu ảnh thật, thiếu giá thì dừng |
| Chữ thành nét | `opentype.js` 2, tải khi khách chạm vào ô tên | Giữ trang đầu nhẹ |
| Hiệu ứng | CSS trước; GSAP 3.15 chỉ cho cảnh "nét thành khối" | Tắt khi máy bật giảm chuyển động |
| Ảnh | `sharp`, nhiều cỡ tạo sẵn | Không tốn phí xử lý |
| Chạy trên | Cloudflare Workers | Như các dự án trước |
| Kiểm thử | Vitest 5, Playwright 1.66, axe | Logic, thao tác thật, tiếp cận |
| Chất lượng code | oxlint, Prettier | Nhanh, chặn gọi ngược tầng |
| Giai đoạn 4 | D1 với Drizzle, R2, Cloudflare Access | Trang quản trị |

### 5.2 Vì sao vinext, không phải OpenNext

| | vinext | OpenNext |
|---|---|---|
| Hướng của Cloudflare | Khuyên dùng cho dự án Next.js mới | Giữ cho dự án đang chạy |
| Kinh nghiệm của mình | Lavish Time | Dozu, Pega, Time Machine |
| Rủi ro | Không bảo đảm đủ mọi tính năng Next.js | Thêm một bước chuyển đổi sau khi build |

Chọn vinext vì đây là dự án mới và Lavish Time đã có sẵn cấu hình. Code vẫn viết theo chuẩn Next.js. **Đường lùi:** ngày đầu của giai đoạn 1 thử đường dẫn động, trang 404, ảnh chia sẻ và link có tham số; nếu hỏng mà không sửa được trong ngày thì chuyển sang OpenNext.

### 5.3 Kiến trúc tầng (lint chặn chiều ngược)

```
app/ → features/ → ui/ → domain/
app/ , features/ → data/ → content/ (JSON)      sau này: data/ → D1
config/brand.ts dùng được ở mọi tầng trên domain/
```

```
personal-3d/
├─ brand/            brand.json, make_logo.py, logo/, fonts/
├─ docs/             ke-hoach.md, adr/
├─ src/
│  ├─ app/           địa chỉ trang, mỗi file vài dòng
│  ├─ features/      thiet-ke, chu-de, tim-qua, mon, lien-he
│  ├─ ui/            nút, ô nhập, thẻ, khung trang
│  ├─ domain/        kiểu, luật: giới hạn tên, tính giá, mã đối chiếu, tin nhắn
│  ├─ data/          nơi duy nhất đọc content
│  ├─ content/       chu-de.json, mon.json, mau-nhua.json, terms.json
│  └─ config/        brand.ts
├─ tests/  scripts/  public/
└─ README.md  AGENTS.md
```

### 5.4 Dữ liệu

| Nhóm | Trường chính |
|---|---|
| **Chủ đề** | slug, tên, câu mở, màu nhấn, biểu tượng, ảnh bìa, ngày mở, ngày đóng, hạn đặt, thứ tự |
| **Món** | slug, mã `P3-01`, tên, các chủ đề, người nhận, giá, các kiểu và giá cộng thêm, kích thước, số ngày làm, chất liệu, lưu ý, ảnh thật, ảnh tay cầm, ngày in thử, `demo` |
| **Cá nhân hóa của món** | số ký tự tối đa, bề rộng chữ, font cho phép, màu cho phép, vị trí chữ |
| **Quyền thiết kế** | tự vẽ hoặc giấy phép nào. Giấy tờ để ở máy chủ shop, repo chỉ ghi loại |
| **Màu nhựa** | tên, mã màu hiển thị, ảnh cuộn thật, còn hàng |

- Một món nằm được trong nhiều chủ đề. Hết mùa thì đóng chủ đề, món vẫn còn.
- Chủ đề tự mở và tự đóng theo ngày, tính theo giờ Việt Nam.
- **Thêm chủ đề mới:** thêm một mục trong `chu-de.json`, gắn vào ít nhất 3 món, thêm ảnh bìa. Không sửa code.

### 5.5 Chỉ tiêu

| Mục | Mức cần đạt |
|---|---|
| Tốc độ trên mạng thật, điện thoại | LCP dưới 2,5 giây, INP dưới 200 ms, CLS dưới 0,1 |
| JavaScript trước khi dùng được | Dưới 200 KB nén |
| Màn hình | 360, 390, 768, 1024, 1440 px, không tràn ngang |
| Tiếp cận | WCAG 2.2 mức AA, dùng được bằng bàn phím, vùng bấm từ 44 px |
| Mở trong app | Thử từ trình duyệt trong Zalo và Facebook |

### 5.6 SEO

- Mỗi chủ đề và mỗi món có tiêu đề, mô tả, ảnh chia sẻ riêng. Dữ liệu có cấu trúc `Product`, `BreadcrumbList`, `Organization`.
- Link có tên khách mang `noindex` và không vào sitemap. Món `demo` cũng vậy.
- `SITE_URL` phải là tên miền thật **lúc build**. Thiếu thì build dừng.
- Từ khóa cụ thể trước: "hộp bút in tên cho bé", "quà 8/3 khắc tên". "Ra hình" là cụm thường nên cần ghi kèm "quà in 3D" ở tiêu đề.

### 5.7 Bảo mật và dữ liệu

- Repo **đang công khai** và thư mục Drive **mở được bằng link**. Không để giá vốn, nhà cung cấp, thông tin khách ở hai nơi này.
- Web không tài khoản, không lưu tên hay ảnh khách. Ảnh để làm đèn được xử lý trên máy khách và gửi thẳng trong Zalo.
- Header bảo mật (CSP, HSTS, `nosniff`) có từ bản đầu. Khóa bí mật đặt bằng lệnh của Cloudflare, không vào git.

---

## 6. Hàng mở web 💡

Cần 8 đến 12 món in thật, 3 món đầu có bộ thiết kế.

| # | Món đề xuất | Giá dự kiến 🧪 | Tên khách | Vì sao |
|---|---|---|---|---|
| 1 | Móc khóa tên nhiều lớp | 39.000 đến 59.000đ | Có | Món làm quen, giới thiệu đúng phong cách |
| 2 | Bảng tên để bàn | 150.000 đến 220.000đ | Có | Quà thầy cô, đồng nghiệp |
| 3 | Hộp bút tên bé | 190.000 đến 250.000đ | Có | Còn ít nơi làm |
| 4 | Đèn ảnh | 230.000 đến 350.000đ | Ảnh | Quà kỷ niệm, giá tốt |
| 5 | Khung ảnh có tên đôi | 180.000 đến 280.000đ | Có | Valentine, kỷ niệm |
| 6 | Bình hoa dáng riêng | 180.000 đến 300.000đ | Không | 8/3, 20/10 |
| 7 | Chữ Phúc hoặc cành mai để bàn | 120.000 đến 250.000đ | Tùy | Tết, năm sau bán lại được |
| 8 | Khay nhỏ khắc lời nhắn | 150.000 đến 250.000đ | Có | Tân gia |

- Giá là ước lượng từ bảng giá đối thủ. Phải tính lại theo giờ in và nhựa thật trước khi đăng.
- **Ảnh cần cho mỗi món:** chính diện · trên tay · trong phòng · cận bề mặt · hộp quà · video 10 giây. Riêng 3 món có thiết kế: chụp cùng góc với bản xem trước để đặt cạnh nhau.

---

## 7. Lộ trình

| Giai đoạn | Thời gian dự kiến 💡 | Claude làm | Chủ shop làm | Xong khi |
|---|---|---|---|---|
| **0. Chốt** | đến 5/1/2027 | Nghiên cứu, tên, logo, kế hoạch | Duyệt tên, logo, kế hoạch; trả lời mục 9 | Có câu trả lời cho câu 1, 2, 3 |
| **1. Nền và ba trang** | 6/1 đến 16/1 | Khung code, trang chủ, trang chủ đề, trang món với bộ thiết kế cho 1 món | Xem trên điện thoại, in thử 1 món từ file web xuất ra | Món in ra khớp bản xem trước |
| **Bán thử Tết** | nhận đơn đến 25/1 | Ảnh và lời giới thiệu cho 2 đến 3 món nhỏ | Bán qua tin nhắn | Biết khách hỏi gì, mua gì |
| **2. Đủ trang** | 18/1 đến 20/2, nghỉ Tết | Các trang còn lại, tìm quà, gửi thiết kế, SEO, kiểm thử | In và chụp 8 món | Không còn món mẫu |
| **3. Mở web** | trước 1/3 | Đưa lên Cloudflare, tên miền, đo tốc độ | Tên miền, link liên hệ, chính sách, hỏi thủ tục | Chạy trên tên miền, kịp đơn 8/3 |
| **4. Quản trị** | sau 8/3 | D1, R2, trang tự thêm món và chủ đề | Tự thêm một chủ đề | Thêm hàng không cần sửa code hay file |
| **5. Mở rộng** | theo số liệu | Xoay 3D, tiếng Anh, đơn số lượng, thanh toán | Chọn theo nhu cầu thật | Có số trước và sau |

**Cách làm việc:** mỗi việc một nhánh và PR, `main` luôn là bản chạy được. **Commit, push, deploy khi chủ shop đồng ý.** Sửa trên máy chủ shop thì đọc bản mới nhất trước, không ghi đè.

---

## 8. Rủi ro và pháp lý

| Mức | Rủi ro | Cách xử lý |
|---|---|---|
| Cao | Chưa có món thật và ảnh thật | In 1 món ngay ở giai đoạn 1, không đợi web xong |
| Cao | Nút "gửi thiết kế" có thể bị xem là đặt hàng trực tuyến theo [Nghị định 248/2026](https://thuvienphapluat.vn/van-ban/Thuong-mai/Nghi-dinh-248-2026-ND-CP-huong-dan-Luat-Thuong-mai-dien-tu-713280.aspx) | Hỏi Bộ Công Thương trước khi mở web |
| Vừa | Màu và bề mặt khác bản xem trước | Ảnh cận bề mặt, ảnh cuộn nhựa, khách duyệt, gửi ảnh món thật trước khi giao |
| Vừa | Dấu tiếng Việt quá mảnh, dễ gãy | Thử in từng font với bộ tên khó: Nguyễn, Trưởng, Quỳnh, Phượng |
| Vừa | Tên thương hiệu trùng | Tra kỹ trước khi mua tên miền và in bao bì |
| Vừa | Đèn: nóng, điện | Nguồn 5V, LED, thử bật lâu, hỏi yêu cầu chứng nhận |
| Vừa | Đồ cho bé: chi tiết nhỏ | Ghi độ tuổi, không bán món có chi tiết rời cho bé dưới 3 tuổi |
| Thấp | vinext còn mới | Đường lùi ở mục 5.2 |

---

## 9. Câu hỏi còn mở

| # | Câu hỏi | Nếu chưa trả lời, làm theo | Cần trước |
|---|---|---|---|
| 1 | Tên Ra Hình và logo đã ổn chưa? | Dùng làm tên tạm, đổi được theo mục 2.5 | Mua tên miền |
| 2 | Tự in hay đặt xưởng, máy gì, khổ bao nhiêu? | Giả định in FDM, khổ 256 mm, có thể 4 màu | Giai đoạn 1 |
| 3 | Đã có món nào in sẵn chưa? | Bắt đầu từ móc khóa tên | Giai đoạn 1 |
| 4 | Link Zalo, Facebook, Instagram, Telegram? | Nút chép tin, ghi "đang cập nhật" | Mở web |
| 5 | Ngân sách cho tên miền, chụp ảnh, bao bì? | Dùng gói miễn phí của Cloudflare | Mở web |
| 6 | Repo để công khai hay riêng tư? | Giữ công khai, không để dữ liệu nhạy cảm | Lần đẩy code đầu |
| 7 | Có cần tiếng Anh ngay không? | Chưa, chừa sẵn chỗ | Giai đoạn 2 |

---

## 10. Công cụ dùng khi làm

`frontend-design` và `web-design-guidelines` cho giao diện · `gsap-*` cho hiệu ứng · `nextjs-on-cloudflare`, `workers-best-practices` cho nền · `test-driven-development` cho phần luật (tên, giá, mã đối chiếu) · `web-perf`, `security-review` trước khi mở web · viết riêng `up-san-pham` và `mo-chu-de` khi có món thật đầu tiên.

---

### Nhật ký thay đổi

- **v0.1 (29/12/2026):** bản đầu, viết từ nghiên cứu ngày 28/12 và kinh nghiệm bốn dự án trước. Tạm chọn tên Ra Hình, tra nhãn hiệu nhanh, vẽ bộ logo, chọn vinext.
