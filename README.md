# personal-3d

Website đồ in 3D khắc tên. Khách xem ảnh món thật, gõ tên để soát kiểu chữ, rồi nhắn tin cho shop để chốt. Thương hiệu: **Khắc**.

**Trạng thái:** nhận diện, techstack và kế hoạch đã duyệt ngày 29/12/2026. Đã có trang chủ, trang dịp, trang món với ô gõ tên, link xem thử, danh sách đã lưu, làm riêng, cách đặt, hỏi đáp, liên hệ, chính sách và hai bài gợi ý. Có tiếng Việt (mặc định) và tiếng Anh ở `/en`, giao diện sáng (mặc định) và tối. Web đang chạy ở địa chỉ thử `workers.dev`, chặn Google. Web hiện 8 món, lấy từ mẫu có giấy phép cho bán nhưng shop chưa tự in và chụp, giá là dự kiến. Chính sách đã chốt ngày 30/12/2026.

**Techstack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, chạy trên Cloudflare Workers qua OpenNext.

## Chạy trên máy

Cần Node.js 22 trở lên.

```bash
npm install
cp .env.example .env
npm run dev          # http://localhost:3000
```

| Lệnh | Việc |
|---|---|
| `npm run dev` | Mở web để sửa, sửa là thấy ngay |
| `npm run preview` | Build rồi chạy trên trình giả lập Cloudflare, http://localhost:8787 |
| `npm run typecheck`, `npm run lint`, `npm test` | Kiểm kiểu, kiểm quy tắc code, kiểm luật và dữ liệu |
| `npm run kiem-seo` | Đi hết các trang của bản preview đang chạy, kiểm luật SEO |
| `npm run e2e` | Kiểm bằng trình duyệt thật ở sáu cỡ màn hình, kiểm tiếp cận |
| `npm run anh` | Thu nhỏ ảnh trong `assets-src/`, tạo ảnh chia sẻ |

## Đưa lên Cloudflare

Cloudflare tự build mỗi khi `main` có code mới. Hai biến dưới đây đặt ở Worker, **Settings → Build → Build variables and secrets**. Mục Variables and Secrets thường chỉ có tác dụng lúc web chạy, build không đọc được.

| Biến | Lúc xem thử | Khi mở web thật |
|---|---|---|
| `SITE_URL` | `https://<tên Worker>.<tên tài khoản>.workers.dev`, đúng địa chỉ web đang chạy | `https://` cộng tên miền thật |
| `DEPLOY_ENV` | `preview`, chặn Google | `production` |

Hai biến được ghi cứng vào trang lúc build, nên đổi xong phải build lại. Đổi tên Worker thì địa chỉ đổi theo, nhớ sửa `SITE_URL`. Để `SITE_URL` là `localhost` thì web vẫn mở được, nhưng gửi link qua Zalo hay Facebook sẽ không có ảnh.

Nhánh chưa gộp cũng được Cloudflare dựng thử, với bộ biến riêng. Thiếu biến thì bản thử tự dùng giá trị tạm và chặn Google. Riêng `main` thiếu biến thì build dừng.

Địa chỉ `workers.dev` bật hay tắt theo `workers_dev` trong `wrangler.jsonc`. Bật tay trên Cloudflare thì lần đưa lên sau sẽ quay về giá trị trong tệp này.

## Thêm hoặc sửa món

Không phải sửa code, chỉ sửa dữ liệu trong `src/content/`. Ghi thiếu hoặc ghi sai thì build dừng và báo đúng chỗ.

1. Đặt ảnh vào `assets-src/`, tên không dấu, ví dụ `bang-ten-go.jpg`, rồi chạy `npm run anh`.
2. Chép một món trong `mon.json`, sửa lại. `dip` ghi món thuộc những dịp nào.
3. Món thật thì `demo: false`, ghi `ngayInThu`, ảnh ghi `loai: "that"`. Món mẫu để `demo: true`, Google sẽ không thấy.
4. Ghi phần chữ tiếng Anh của món vào `src/content/en/mon.json`, cùng `slug`. Giá, ảnh, số ngày không ghi lại. Thiếu câu thì build dừng và chỉ chỗ.
5. Muốn món hiện trên web thì thêm mã món vào `mo-ban.json`. Thứ tự trong tệp là thứ tự trên web. Món không có mã ở đây thì ẩn, địa chỉ của nó tạm chuyển về trang tất cả món.
6. Thêm dịp mới: thêm một mục trong `chu-de.json` và gắn ít nhất ba món. Ít hơn ba món thì dịp tự ẩn.
7. Đổi địa chỉ một trang đã lên mạng: ghi địa chỉ cũ vào `slugCu`, web tự chuyển hướng.

### Ảnh đầu trang và tên hiện trên ảnh món

Hai phần này chỉ nhận ảnh shop tự chụp (`loai: "that"`). Chưa có ảnh thì web dùng ảnh thẻ quà của tác giả mẫu và không hiện hiệu ứng tên.

Ảnh lớn đầu trang chủ, ghi vào một ảnh trong `mon.json`. Tên trên món phải là tên tiếng Việt có dấu, cả web chỉ một ảnh:

```json
{ "tep": "the-qua-bao-chau", "ta": "Thẻ quà trắng khắc tên Bảo Châu trên bàn gỗ", "loai": "that", "dauTrang": true, "tenTrongAnh": "Bảo Châu" }
```

Ảnh để tên khách gõ hiện lên món. Chụp món **chưa có chữ** ở chỗ khắc, chụp ngang. `x`, `y`, `rong`, `cao` là phần trăm của ảnh, đo từ góc trên bên trái, `xoay` là độ nghiêng của chữ:

```json
{ "tep": "bang-ten-trong", "ta": "Bảng tên gỗ chưa khắc chữ, nhìn thẳng", "loai": "that", "choTen": { "x": 20, "y": 40, "rong": 60, "cao": 20, "xoay": 0, "mauChu": "#1d1d1d" } }
```

## Sửa chính sách, hỏi đáp, bài gợi ý

Cũng nằm trong `src/content/`, không phải sửa code.

1. Con số chung (cọc, số ngày báo lỗi, số lần sửa hình, số ngày giao) ghi một lần ở `dieu-khoan.json`. Các trang tự lấy theo.
2. Lời từng trang chính sách ở `chinh-sach.json`, câu hỏi ở `hoi-dap.json`.
3. **Chính sách đã chốt** (`demo: false` trong `dieu-khoan.json`). Muốn đổi mức cọc, số ngày thì sửa ở tệp này, mọi trang đổi theo. Vẫn cần ít nhất một món thật thì Google mới thấy các trang có cam kết.
4. Sửa tệp nào thì sửa tệp cùng tên trong `src/content/en/`. Số đoạn, số ý hai bên phải bằng nhau.
5. Thêm bài gợi ý: thêm một mục trong `goi-y.json`. Món nhắc trong bài lấy theo `slug` của `mon.json`, giá tự cập nhật.

Tên người bán, địa chỉ, mã số thuế ghi ở `src/shared/config/nguoi-ban.ts`. Thiếu một mục thì bản thử vẫn chạy và ghi "Đang cập nhật", bản `production` thì build dừng.

Link Zalo, Messenger, Instagram, Telegram ghi ở `src/shared/config/lien-he.ts`. Câu chữ trên web ghi ở `chu-giao-dien.ts` (nút, nhãn) và `chu-trang.ts` (từng trang) trong cùng thư mục.

## Tài liệu

| Cần gì | Mở |
|---|---|
| Kế hoạch website, bản duy nhất | `docs/ke-hoach.md` |
| Vì sao chọn công nghệ và cách làm này | `docs/adr/` |
| Quy tắc khi sửa repo | `AGENTS.md` |
| Ảnh lấy ở đâu | `docs/nguon-anh.md` |
| Cách dùng logo, màu, chữ, lời lẽ | `brand/README.md` |
| Màu, chữ, cỡ logo viết sẵn cho code | `brand/brand.json`, `brand/mau.css` |

Phông Viaoda Libre và Commissioner dùng giấy phép SIL OFL 1.1, xem hai tệp `OFL-*.txt` trong `brand/chu/`.
