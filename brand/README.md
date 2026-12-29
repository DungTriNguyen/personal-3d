# Bộ nhận diện Khắc

Đèn và đồ khắc tên. Khắc là chạm chữ lên món đồ, cũng là một khắc muốn giữ lại. Trong chữ ắ, dấu trăng là đĩa đèn dầu, dấu sắc là ngọn lửa.

Màu, chữ, cỡ logo và lời lẽ viết sẵn trong `brand.json`. Code đọc đường dẫn logo và phông chữ từ đó, không gõ tay tên tệp.

## Có gì trong thư mục

| Tệp | Dùng để làm gì |
|---|---|
| `brand.json` | Tên, khẩu hiệu, màu, chữ, cỡ logo, lời lẽ, cách chụp ảnh, bao bì |
| `mau.css` | Màu của ba bảng, viết thành biến CSS |
| `logo/svg/` | Logo ba cỡ, mỗi cỡ năm bản cho năm loại nền |
| `logo/bieu-tuong/` | Biểu tượng, ảnh đại diện, biểu tượng trình duyệt và màn hình điện thoại |
| `chu/` | Phông chữ bản gốc, giấy phép, và bản nhẹ cho web trong `chu/web/` |

## Chọn logo nào

| Bản | Khi nào | Tệp |
|---|---|---|
| Bản chính | Rộng từ 40 mm hoặc 160 px | `logo/svg/logo-khac-<nền>.svg` |
| Bản nhỏ | Rộng 20 đến 40 mm, 80 đến 160 px | `logo/svg/logo-khac-ban-nho-<nền>.svg` |
| Bản rất nhỏ | Rộng 14 đến 20 mm, 56 đến 80 px | `logo/svg/logo-khac-ban-rat-nho-<nền>.svg` |
| Biểu tượng | Ảnh đại diện, biểu tượng trình duyệt, chỗ nhỏ hơn nữa, đáy món đồ | `logo/bieu-tuong/` |

`<nền>` là `nen-toi`, `nen-sang`, `nen-son`; bản một màu là `den` và `trang`. Không đổi màu, không kéo méo, không thêm bóng hay hào quang quanh logo.

## Màu

| Tên | Mã | Dùng cho |
|---|---|---|
| Đêm | `#17100d` | Nền trang, nền ảnh |
| Sơn son | `#a4231a` | Nút bấm, bao bì, dịp lễ |
| Giấy ngà | `#efe3cf` | Chữ trên nền tối |
| Lửa | `#ffc65c` | Chỉ dùng cho ngọn lửa và ánh đèn |

Web có ba bảng màu: Đêm là mặc định, Sơn son (`data-mau="son"`), Giấy ngà (`data-mau="nga"`). Khách bấm sang giao diện sáng thì cả trang dùng bảng Giấy ngà (`data-giao-dien="sang"` ở thẻ `html`), riêng cảnh đèn, trang dịp nền đỏ và chân trang giữ màu cũ.

Lửa quá nhạt trên giấy ngà (1,2:1), nên số bước, gạch dưới mục đang chọn và viền ô đang gõ dùng `--diem`: bằng Lửa ở hai bảng tối, thành nâu đồng `#8f5410` ở bảng Giấy ngà. Nút đỏ son so với nền Đêm chỉ chênh 2,5:1, nên nút luôn phải có chữ, không dùng nút đỏ chỉ có biểu tượng.

## Chữ

Viaoda Libre cho tiêu đề và chữ khắc. Commissioner cho nội dung, giá và nút bấm. Cả hai đủ dấu tiếng Việt, giấy phép mở SIL OFL 1.1.

### Chữ in lên món đồ

Không dùng thẳng phông Viaoda Libre để in. Nét mảnh nhất của nó chỉ dày 1,6% chiều cao chữ hoa: chữ cao 20 mm thì nét còn 0,3 mm, đầu in 0,4 mm dễ bỏ mất. Mục tiêu là nét mảnh nhất dày từ 0,8 mm, bằng hai đường nhựa.

| Chỗ in | Phông | Cỡ nhỏ nhất |
|---|---|---|
| Chụp đèn, bảng tên, nắp hộp | Viaoda Libre, làm dày nét thêm 0,033 lần cỡ chữ | Chữ hoa cao 15 mm |
| Móc khóa, chữ nhỏ | Commissioner 600, giữ nguyên nét | Chữ hoa cao 7 mm |
| Dấu của shop ở đáy món | Biểu tượng | Rộng 10 mm |

Khi làm dày nét, dấu trên và dấu mũ của các chữ ấ, ế, ố, ẵ gần chạm nhau, in ra là dính. Hai chữ cạnh nhau cũng vậy, có chỗ chỉ còn hở 0,04 mm. Vì vậy phải nhích dấu lên và giãn chữ ra cho tới khi chỗ nào cũng hở từ 0,6 mm. Giấy phép của phông cho phép sửa như thế.

Các số này đo từ hình chữ trên máy, chưa in thử. In xong bảng thử ở mục 6.1 của kế hoạch thì sửa lại theo món thật.

## Lời lẽ

- Ít lời. Mỗi câu một ý, nói về món đồ, ánh sáng và cái tên.
- Trang trọng mà gần: xưng shop, gọi bạn.
- Nói rõ cách làm và giới hạn của món, không khen suông.
- Tránh: sang trọng, đẳng cấp, siêu đẹp, giá sốc.

## Đổi sang bộ khác

Thay cả thư mục `brand/` bằng một bộ có cùng cách sắp xếp thì màu, chữ và logo đổi theo. Logo Khắc vẽ riêng theo hai cái dấu của chữ ắ, nên đổi tên là phải vẽ logo mới. Phần nào của web phải làm lại thì xem mục 2.5 của `docs/ke-hoach.md`.
