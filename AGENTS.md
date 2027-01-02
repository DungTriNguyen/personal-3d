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

## Code nằm ở đâu

```
src/app → src/features → src/shared → src/domain
src/app → src/data → src/content/*.json
```

- `domain/`: luật và kiểu dữ liệu, không biết gì về React. Luật mới thì viết bài thử trong `tests/don-vi/` trước.
- `data/`: nơi duy nhất đọc `content/`. Trang đọc dữ liệu ở `app/` rồi truyền xuống, `features/` không tự đọc.
- `features/<tên>/`: chỉ dùng qua `index.ts`. `thu-chu` và `trang-chu` là phần riêng của thương hiệu, còn lại dùng chung được.
- `shared/config/`: câu chữ, link liên hệ, thương hiệu. Không viết câu chữ thẳng trong giao diện.
- `worker/`: cửa vào và kho nội dung của trang quản trị (ADR-005). Chạy ngoài Next.js, chỉ cất và trả dữ liệu, không tính toán nặng. Lệnh nào cũng phải qua `vaoCua`, lệnh ghi phải qua `cungNguon`.
- **Trang quản trị** ở `src/features/quan-tri/`, chỉ có tiếng Việt, luôn `noindex`. Luật kiểm món và dịp dùng chung `domain/soat.ts` với lúc build, không viết luật riêng cho màn hình.
- **Nội dung gốc:** build có biến `NGUON_NOI_DUNG` thì `scripts/noi-dung.ts` ghi đè món, dịp, màu, con số và `cua-hang.json` bằng bản đã đăng. Thêm trường mới vào dữ liệu thì phải có giá trị mặc định, nếu không bản đã đăng cũ sẽ làm build dừng.
- Trang quản trị dùng `chu-theo.ts` trên trình duyệt. Trang khách thì không, vì sẽ tải chữ của cả hai thứ tiếng, `tests/don-vi/goi-web.test.ts` canh việc này.
- **Hai ngôn ngữ** (ADR-004): tiếng Việt ở địa chỉ gốc và là mặc định, tiếng Anh thêm `/en`. Trang viết một lần ở `src/app/_trang/`, nhận `nn`; tệp trong `(vi)` và `(en)/en` chỉ gọi lại, thêm trang thì thêm cả hai.
- Sửa chữ tiếng Việt thì sửa luôn bản tiếng Anh cùng tên: `src/content/en/*.json`, `src/shared/config/*.en.ts`. Thiếu câu thì build dừng.
- Link trong web dùng `LienKet`, không dùng `next/link`. Chữ ở phần chạy trên trình duyệt lấy bằng `useChu()`.
- Trang mới lấy tiêu đề và mô tả từ `pageMetadata()`, luật lên Google ở `domain/len-google.ts`.
- Không dùng CSS module, vì bộ xử lý Tailwind đang nhận mọi tệp `.css`.

## Trước khi commit

```bash
npm run typecheck && npm run lint && npm test
npm run preview                     # để chạy, mở cửa sổ khác cho hai lệnh dưới
npm run kiem-seo && npm run e2e
```

Đụng tới giao diện thì tự xem ở 390 px và 1440 px. Commit theo Conventional Commits.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
