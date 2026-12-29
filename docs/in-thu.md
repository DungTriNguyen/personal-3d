# In thử chữ xuyên sáng

Câu "bật lên, tên bạn hiện ra" là lời hứa lớn nhất của web, nên phải in thử trước khi bán đèn (kế hoạch mục 6.1). Có bốn tấm phẳng 130 × 130 mm, mỗi tấm ba dòng "Nguyễn Quỳnh", chữ hoa cao 15 mm. Tệp STL nằm trong thư mục tài liệu của dự án, không để trong repo vì nặng.

| Tấm | Thành dày | Ba dòng chữ | Nhựa cần, nếu in đặc |
|---|---|---|---|
| 1, chữ sẫm | 0,8 mm | dày thêm 0,8; 1,2; 1,6 mm ở mặt trong | khoảng 20 g |
| 2, chữ sẫm | 1,0 mm | như trên | khoảng 24 g |
| 3, chữ sẫm | 1,2 mm | như trên | khoảng 28 g |
| 4, chữ sáng | 1,6 mm | khoét từ mặt trong, còn 0,6; 0,8; 1,0 mm | khoảng 31 g |

## Cách in

- Nhựa PLA trắng sữa, đầu in 0,4 mm.
- Mỗi lớp 0,2 mm, lớp đầu cũng 0,2 mm, vì mọi độ dày trong tệp đều chia hết cho 0,2.
- Độ đặc 100%, không cần đỡ.
- Đặt tấm đúng như trong tệp: mặt phẳng nằm xuống bàn in, chữ quay lên. Trong phần mềm in, chữ nhìn ngược là đúng, vì đó là mặt trong của chụp đèn.
- Giữ cỡ 100%, không phóng to thu nhỏ.

Gấp thì in tấm 2 và tấm 4 trước.

## Cách xem

1. Trong phòng tối, để bóng LED dưới 9 W cách tấm ít nhất 20 mm, về phía mặt có chữ nhô.
2. Đứng xa 2 m, xem dòng nào đọc rõ nhất.
3. Tắt đèn, bật đèn phòng, nhìn gần mặt phẳng. Dòng nào còn lộ chữ thì bỏ.
4. Soát dấu ngã của "ễ" và dấu huyền của "ỳ" có dính vào chữ không.
5. Chụp mỗi tấm hai ảnh, một lúc bật và một lúc tắt, máy để yên một chỗ.

**Đạt khi** đọc được tên từ 2 m lúc bật, không thấy chữ lúc tắt, dấu không dính, không lộ bóng đèn.

Số tốt nhất ghi vào `brand/README.md`. Sau đó in một chụp đèn thật với các tên khó: Phượng, Trưởng An, Khắc.

## Đo được khi dựng tệp

- Mức làm dày nét cũ, 0,028 lần cỡ chữ, chỉ cho nét mảnh nhất 0,73 mm ở chữ hoa 15 mm. Đã đổi sang 0,033, nét mảnh nhất 0,83 mm. Hình trên web vẽ theo cùng số này.
- Làm dày xong thì các chữ cạnh nhau gần như chạm, có chỗ chỉ hở 0,04 mm. Tệp đã đẩy các chữ và dấu ra để chỗ nào cũng hở từ 0,6 mm. Khi in món thật cũng phải làm như vậy.
