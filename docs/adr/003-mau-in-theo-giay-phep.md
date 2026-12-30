# ADR-003: Lấy mẫu in từ Printables theo giấy phép Creative Commons

- **Trạng thái:** Đã chấp nhận, 29/12/2026. Chủ shop yêu cầu đưa sản phẩm thật vào web thay cho hàng mẫu.

## Bối cảnh

- Web có 9 món mẫu dùng ảnh Unsplash và hình dựng. Khách nhìn vào không biết món thật ra sao.
- Shop chưa có món nào in sẵn, chưa có ảnh chụp.
- Lấy ảnh và mẫu từ web của shop khác là dùng đồ của người khác khi chưa được phép. Repo này công khai nên càng lộ rõ.
- Nhiều người vẽ mẫu đăng lên [Printables](https://www.printables.com) kèm ảnh bản in của họ và ghi rõ giấy phép.

## Quyết định

1. **Chỉ nhận ba giấy phép:** CC0, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Ba loại này cho bán và cho sửa. Bản có NC cấm bán. Bản có ND cấm sửa, mà khắc thêm tên là sửa. Luật nằm ở `GIAY_PHEP` trong `src/domain/mon.ts`, sai thì build dừng.
2. **Mỗi món ghi đủ:** tên mẫu gốc, tác giả, link, giấy phép, và cả mẫu mà tác giả đã dựa vào. Trang món và trang `/nguon-mau` hiện các thông tin này.
3. **Dùng ảnh của tác giả, có nhãn "Ảnh tác giả".** Trang món nói rõ tên trong ảnh chỉ là ví dụ, có món chưa có phần khắc tên. Ưu tiên mẫu có ảnh chụp đã in tên. Loại ảnh là `tac-gia`.
4. **Vẫn là `demo: true`.** Giá, chỗ khắc và số ngày làm là ước lượng. Món chỉ bỏ `demo` khi shop đã in thử và thay bằng ảnh của mình, còn ảnh `tac-gia` thì build dừng.

## Đã cân nhắc

| Cách | Vì sao không chọn |
|---|---|
| Lấy ảnh từ shop in 3D khác | Vi phạm bản quyền, khách dễ tưởng là hàng của shop |
| Mua gói mẫu có giấy phép bán (Patreon, Cults) | Tốn tiền trước khi biết món nào bán được. Có thể thêm sau |
| Tự vẽ hết | Tốn thời gian, chưa kịp dịp Tết |

## Hệ quả

- Có đủ món thật để xem ở mọi dịp. Số món hiện tại ở mục 6 của kế hoạch.
- Trước khi bán món nào phải mở lại link gốc xem giấy phép còn như cũ, tải tệp, in thử, chụp ảnh, tính lại giá.
- Tệp đã chỉnh từ mẫu CC BY-SA mà đưa cho người khác thì phải giữ giấy phép đó.
- Giấy phép Creative Commons không gồm quyền nhãn hiệu hay quyền hình ảnh nhân vật. Mẫu có nhân vật, logo thì vẫn không nhận dù giấy phép ghi được bán.
