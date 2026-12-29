# Nguồn ảnh đang dùng trên web

**Chưa có ảnh nào là ảnh món shop in.** Trước khi mở bán món nào thì thay ảnh của món đó. Món còn ảnh của người khác phải để `demo: true`, bỏ dòng đó mà chưa thay ảnh thì build dừng.

## Ảnh món

Ảnh của chính người vẽ mẫu, lấy từ trang mẫu trên Printables, theo cùng giấy phép với mẫu. Tên tác giả, link và giấy phép nằm ở trường `thietKe` của từng món trong `src/content/mon.json`, và hiện ở trang `/nguon-mau`. Tên tệp là `<slug của món>-<số>`. Ảnh đã thu nhỏ, vài tấm có cắt bớt viền. Lý do chọn cách này: [ADR-003](adr/003-mau-in-theo-giay-phep.md).

## Ảnh khác

Lấy từ Unsplash theo [Giấy phép Unsplash](https://unsplash.com/license): được dùng cho việc kinh doanh, không bắt buộc ghi tên, không được bán lại nguyên ảnh. Tên người chụp nằm ở `src/content/nguon-anh.json`.

| Ảnh trên web | Dùng cho | Người chụp |
|---|---|---|
| `canh-den-doc-*`, `canh-den-ngang-*`, `den-chup-gan` | cảnh đèn đầu trang, đèn chụp gân | [EProjets Lab](https://unsplash.com/photos/a-white-vase-sitting-on-top-of-a-table-6hbEh_1VDhw) |
| `lam-rieng-tuong` | mục làm riêng | [Sparsh Paliwal](https://unsplash.com/photos/a-person-is-holding-a-small-white-statue-u3cYbsqu9Us) |
| `viec-in-lop` | mục các bước | [Jakub Żerdzicki](https://unsplash.com/photos/a-close-up-of-a-machine-with-wires-attached-to-it-DX0YfVfjljk) |
| `viec-ve-mau` | mục các bước | [QIU DEXING](https://unsplash.com/photos/laptop-displaying-3d-model-with-warm-lamp-light-aaJ6l22Y1Vk) |

Cảnh đèn lúc tắt được chỉnh từ ảnh lúc bật, nền cũng đã đổi.

## Ảnh gốc ở đâu

Ảnh gốc nằm trong `assets-src/`, không đưa lên repo. Chạy `npm run anh` thì ảnh được thu nhỏ vào `public/anh/`.
