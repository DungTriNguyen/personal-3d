# Quy tắc cho người và AI làm trong repo này

Đọc `docs/ke-hoach.md` trước, rồi `brand/README.md` nếu đụng tới giao diện hay lời lẽ. Trả lời chủ shop bằng tiếng Việt.

- Chỉ commit, push, deploy khi chủ shop đồng ý. Mỗi việc một nhánh và PR, không đẩy thẳng `main`.
- Không sửa code của Dozu, Pega, Time Machine, Lavish Time khi làm web này.
- **Repo công khai:** không để giá vốn, lợi nhuận, nhà cung cấp, thông tin khách, khóa bí mật.
- Không bịa đánh giá, số đã bán, chứng nhận, thông số. Dữ liệu mẫu gắn `demo: true`.
- **Đèn và món có điện:** chưa có kết luận hợp quy thì không mở bán, không ghi chữ nào về chứng nhận. Xem mục 8.1 của kế hoạch.
- Không dùng nhân vật, logo, ảnh của người khác khi chưa có quyền. Ảnh món là ảnh chụp thật, hình dựng phải ghi "Hình xem thử".
- Tên thương hiệu còn có thể đổi: chỉ viết ở `brand/brand.json` và `src/shared/config/brand.ts`. Mã sản phẩm, repo và Worker không mang tên thương hiệu.
- Màu, phông chữ, đường dẫn logo lấy từ `brand/`. Không viết mã màu cứng trong giao diện.
- Repo chỉ chứa bộ nhận diện đang dùng. Bộ khác để ngoài repo.
- **Techstack đã chốt:** Next.js 16 và OpenNext trên Cloudflare Workers, làm tương tự Time Machine. Next.js 16 khác các bản cũ, đọc tài liệu trong `node_modules/next/dist/docs/` trước khi viết code. Giữ bảy điều ở mục 5.2 của kế hoạch.
- **Mobile first.** Viết giao diện cho 360 px trước rồi mở rộng. Ô nhập từ 16 px, vùng bấm từ 44 px, không có thao tác chỉ dùng được bằng rê chuột. Xem mục 5.5.
- **SEO là yêu cầu chính.** Trang mới phải có tiêu đề, mô tả, địa chỉ chuẩn, ảnh chia sẻ, có trong sitemap hoặc có `noindex`. Địa chỉ đã lên mạng thì không đổi, buộc phải đổi thì chuyển hướng. Xem mục 5.6.
- Đổi thư viện, kiến trúc hay nguồn dữ liệu thì ghi lý do vào `docs/adr/` trước khi code.
- Kế hoạch chỉ có một bản. Đổi gì sửa thẳng vào `docs/ke-hoach.md` và ghi nhật ký cuối file.
