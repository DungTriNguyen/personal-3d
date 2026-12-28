# personal-3d

Website quà in 3D làm riêng theo chủ đề. Khách gõ tên, xem trước, rồi gửi thiết kế qua tin nhắn để chốt. Tên thương hiệu tạm: **Ra Hình**.

**Trạng thái:** đang lên kế hoạch, chưa có code web.

| Cần gì | Mở |
|---|---|
| Kế hoạch website, bản duy nhất | `docs/ke-hoach.md` |
| Quy tắc khi sửa repo | `AGENTS.md` |
| Tên, màu, chữ cái của logo | `brand/brand.json` |
| File logo SVG | `brand/logo/` |

## Đổi tên hoặc màu logo

```bash
pip install fonttools shapely
python brand/make_logo.py brand/brand.json brand/logo
```

Tên có hai từ thì từ đầu là nét viền, phần sau là khối đặc. Font Epilogue dùng giấy phép SIL OFL, xem `brand/fonts/OFL-Epilogue.txt`.
