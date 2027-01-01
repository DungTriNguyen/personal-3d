# ADR-005: Trang quản trị, nội dung lưu trên Cloudflare, trang khách vẫn dựng sẵn

- **Trạng thái:** Đã chấp nhận, 2/1/2027. Chủ shop chọn làm phần quản lý web trước, sổ đơn để sau.

## Bối cảnh

- Chủ shop muốn tự thêm món, đổi ảnh, giá, ngày nhận đơn mà không sửa tệp trong repo.
- Trang khách phải dựng sẵn lúc build để nhanh và để Google đọc được (kế hoạch mục 5.2).
- Gói miễn phí của Cloudflare cho mỗi yêu cầu vào Worker khoảng 10 ms tính toán.
- Mã khóa mà Cloudflare tự tạo cho Workers Builds không có quyền với D1. Thêm D1 vào cấu hình thì lần đưa web lên kế tiếp có thể hỏng.

## Quyết định

1. **Trang khách giữ nguyên là trang tĩnh.** Bấm Đăng thì máy chủ cất một bản nội dung, rồi gọi [Deploy Hook](https://developers.cloudflare.com/workers/ci-cd/builds/deploy-hooks/) để Cloudflare dựng lại web, khoảng hai phút.
2. **Nội dung và ảnh gốc lưu trong một Durable Object dùng SQLite.** Nó được tạo cùng lúc đưa Worker lên, không phải tạo kho riêng, không cần thêm quyền, không cần R2. Chỉ một người sửa nên một kho là đủ. Ba bảng: `muc` (bản nháp, mỗi món hoặc dịp một dòng), `phien_ban` (50 bản đã đăng gần nhất), `anh`.
3. **Lúc build, `scripts/noi-dung.ts` chạy đầu tiên.** Có biến `NGUON_NOI_DUNG` thì lấy bản đã đăng từ web đang chạy, ghi vào `src/content/` và tải ảnh về để thu nhỏ. Lấy không được thì build dừng, web cũ vẫn chạy. Không có biến thì dùng nội dung trong repo, nên bản thử của nhánh và máy người sửa code chạy như trước.
4. **Cửa vào là Cloudflare Access** chặn đường dẫn `/quan-tri`. Worker tự kiểm lại chữ ký, nơi nhận và email trong thẻ vào cửa ở mọi lệnh gọi `/quan-tri/api/*`. Chưa khai đủ biến thì cửa đóng. Worker có tệp tĩnh không đọc được `ctx.access` nên phải kiểm thẻ bằng thư viện `jose`.
5. **Màn quản trị chạy ở trình duyệt.** Máy chủ chỉ cất và trả dữ liệu. Trình duyệt thu nhỏ ảnh, soát bằng đúng luật ở `src/domain` và `taoKho`, và vẽ bản xem thử bằng đúng các trang của web. Lúc build soát lại lần nữa.
6. **Có gì trong trang quản trị:** món, thứ tự món, dịp, màu nhựa, các con số chính sách, link liên hệ, thông tin người bán. Bài gợi ý, hỏi đáp, lời chính sách vẫn sửa trong repo.

7. **Ẩn món không làm hỏng trang khác.** Bài gợi ý bỏ qua món đang ẩn, ảnh bìa và ảnh chia sẻ tự lấy ảnh khác. Món đang ẩn viết dở không chặn việc đăng. Món đang hiện mà thiếu thì nút Đăng chỉ ra chỗ thiếu.

## Đã cân nhắc

| Cách | Vì sao không chọn |
|---|---|
| D1 và R2 như kế hoạch ban đầu | Phải tạo tay, D1 cần thêm quyền cho mã build, R2 đòi thẻ thanh toán. Dữ liệu chỉ vài trăm KB và vài trăm ảnh |
| Trang khách đọc thẳng từ kho | Đổi là thấy ngay, nhưng mất lợi thế trang tĩnh và dễ vượt 10 ms |
| Quản trị ghi thẳng vào GitHub | Phải giữ mã khóa GitHub trên web, ảnh gốc nằm công khai trong repo |
| Dịch vụ quản lý nội dung có sẵn | Thêm một tài khoản, luật riêng của shop vẫn phải viết lại |

## Hệ quả

- Từ lúc đặt `NGUON_NOI_DUNG`, trang quản trị là bản gốc của sáu nhóm trên. Sửa `mon.json` trong repo không còn tác dụng với web thật. Muốn chép về repo thì chạy `npm run noi-dung -- <địa chỉ web>`.
- Đổi luật trong `src/domain` mà dữ liệu đã đăng không đạt thì build dừng. Thêm trường mới thì phải có giá trị mặc định.
- Bản đã đăng đọc được không cần đăng nhập ở `/noi-dung/…`, vì nội dung đó vốn hiện trên web. Không ghi giá vốn hay thông tin khách vào trang quản trị.
- Trang xem thử dùng lại thành phần của web ở trình duyệt, nên `chu-theo.ts` không còn khai `server-only`. Một bài thử đi theo các lệnh import để chắc trang khách không tải chữ của cả hai thứ tiếng.
- Lưu lượng miễn phí của Durable Object là 100.000 yêu cầu mỗi ngày và 5 GB, trang khách không dùng tới.
