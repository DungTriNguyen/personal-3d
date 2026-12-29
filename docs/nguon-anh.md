# Nguồn ảnh đang dùng trên web

**Tất cả là ảnh tạm.** Trước khi mở bán phải thay bằng ảnh món do shop in, vì khách sẽ tin đó là hàng của shop. Món nào còn ảnh tạm thì phải để `demo: true`, bỏ dòng đó mà chưa thay ảnh thì build dừng.

## Ảnh của người khác

Lấy từ Unsplash theo [Giấy phép Unsplash](https://unsplash.com/license): được dùng cho việc kinh doanh, không bắt buộc ghi tên, không được bán lại nguyên ảnh.

| Ảnh trên web | Dùng cho | Ảnh gốc |
|---|---|---|
| `canh-den-doc-*`, `canh-den-ngang-*`, `den-chup-gan` | cảnh đèn đầu trang, đèn chụp gân | [1732552599124-f3dd512c02ff](https://images.unsplash.com/photo-1732552599124-f3dd512c02ff?w=1200) |
| `den-dau-giuong` | đèn đầu giường | [1786840320376-79cd01e84fa5](https://images.unsplash.com/photo-1786840320376-79cd01e84fa5?w=1200) |
| `binh-hoa-khac-loi-nhan` | bình hoa | [1703221561813-cdaa308cf9e7](https://images.unsplash.com/photo-1703221561813-cdaa308cf9e7?w=1200) |
| `khoi-ten-de-ban` | khối tên | [1749675336897-976d979d461b](https://images.unsplash.com/photo-1749675336897-976d979d461b?w=1200) |
| `hop-khac-ten` | hộp | [1740625948252-a96c3cc5fb3c](https://images.unsplash.com/photo-1740625948252-a96c3cc5fb3c?w=1200) |
| `lam-rieng-tuong` | mục làm riêng | [1684770114368-6e01b4f8741a](https://images.unsplash.com/photo-1684770114368-6e01b4f8741a?w=1200) |
| `viec-in-lop` | mục các bước | [1704283860614-803aa8be7993](https://images.unsplash.com/photo-1704283860614-803aa8be7993?w=1200) |
| `viec-ve-mau` | mục các bước | [1776090893591-90f5ea3fa523](https://images.unsplash.com/photo-1776090893591-90f5ea3fa523?w=1200) |

Tên những người chụp ghi ở mục "Nguồn ảnh" cuối trang web. Cảnh đèn lúc tắt được chỉnh từ ảnh lúc bật, vài ảnh đã đổi nền hoặc chỉnh màu.

## Hình tự dựng

`bang-ten-de-ban`, `chen-nen-khac-ten`, `moc-khoa-khac-ten`, `chu-phuc-khac-ten` là hình dựng từ công cụ khắc chữ của web. Trên web luôn có nhãn "Hình xem thử".

## Ảnh gốc ở đâu

Ảnh gốc nằm trong `assets-src/`, không đưa lên repo. Chạy `npm run anh` thì ảnh được thu nhỏ vào `public/anh/`.
