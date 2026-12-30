import type { Rong } from "./chu-giao-dien";
import { thuongHieu } from "./brand";

/**
 * Chữ của các trang chỉ máy chủ vẽ, bản tiếng Việt. Bản tiếng Anh ở chu-trang.en.ts. Tách khỏi chu-giao-dien.ts để điện thoại không phải tải kèm.
 * Con số cam kết lấy từ dieu-khoan.json, truyền vào qua tham số.
 */
export const chuTrangVi = {
  trangChu: {
    moTa: "Hộp trang sức, chân nến, bình hoa, bảng tên, móc khóa in 3D khắc tên. Gõ tên là thấy ngay kiểu chữ, nhắn shop qua Zalo hoặc Messenger, đặt từ một cái.",
  },
  tatCaMon: {
    tieuDe: "Đồ in 3D khắc tên theo yêu cầu",
    moTa: "Tất cả món khắc tên được: bảng tên, hộp trang sức, chân nến, bình hoa, móc khóa, chữ Phúc. Mỗi món có giá, cỡ, số ngày làm và ô gõ tên để xem thử.",
  },
  xem: {
    moTa: (ten: string) =>
      `Bản xem thử ${ten.toLowerCase()} với tên, kiểu khắc và màu đã chọn. Mở link là thấy đúng bản này, có mã đối chiếu để nhắn shop.`,
  },
  cachDat: {
    tieuDe: "Cách đặt một món khắc tên",
    moDau:
      "Bạn cho shop biết ba điều: món nào, khắc chữ gì, cần trước ngày nào. Máy chỉ chạy sau khi bạn đã xem hình và đồng ý.",
    buocDe: "Các bước",
    buoc: (coc: number, sua: number, giao: string) => [
      {
        de: "Chọn món, gõ chữ",
        ta: "Mở món ra, gõ tên, chọn kiểu khắc và màu. Khung xem thử đổi theo ngay, chữ dài quá thì web báo.",
      },
      {
        de: "Gửi lời nhắn cho shop",
        ta: "Web soạn sẵn lời nhắn có đủ lựa chọn và mã đối chiếu. Bạn gửi qua kênh chat quen dùng.",
      },
      {
        de: "Soát hình duyệt",
        ta: `Shop gửi hình, giá và ngày giao. Bạn soát từng dấu. Sửa ${sua} lần không tính thêm tiền.`,
      },
      {
        de: "Đặt cọc",
        ta: `Cọc ${coc}% sau khi duyệt hình. Nhận cọc xong máy mới chạy, chưa chạy mà bạn đổi ý thì shop trả lại đủ.`,
      },
      {
        de: "Xem ảnh món thật",
        ta: "Làm xong shop chụp món của bạn gửi xem. Ưng rồi bạn mới trả phần còn lại.",
      },
      { de: "Nhận hàng", ta: `Shop gửi đi, thường ${giao} là tới. Phí giao đã báo từ lúc chốt đơn.` },
    ],
    ngayDe: "Món nào làm bao lâu",
    ngayTa: (giao: string) => `Tính từ lúc bạn duyệt hình. Cộng thêm ${giao} giao hàng.`,
    ngayCot: ["Món", "Làm trong", "Giá"],
    hanDe: "Hạn đặt từng dịp",
    hanTa:
      "Sát lễ thì máy kín và bên giao hàng quá tải, nên shop ngừng nhận trước vài ngày. Quà không theo dịp thì đặt lúc nào cũng được.",
    guiDe: "Nhắn gì để shop trả lời được ngay",
    gui: [
      "Tên món hoặc link xem thử trên web.",
      "Chữ cần khắc, gõ đủ dấu, đúng chữ hoa chữ thường.",
      "Số lượng. Nhiều tên thì mỗi dòng một tên.",
      "Ngày cần có, và tỉnh thành nơi nhận.",
    ],
    themDe: "Đọc trước khi cọc",
    nut: "Xem các món",
  },
  hoiDap: {
    tieuDe: "Hỏi đáp",
    moDau: "Những câu khách hay hỏi trước khi đặt. Chưa thấy câu của bạn thì nhắn shop.",
    nhom: {
      "dat-hang": "Đặt hàng",
      "chu-khac": "Chữ và hình khắc",
      nhua: "Nhựa và cách giữ",
      "giao-doi": "Giao hàng, đổi trả",
    },
    xemThem: "Xem đủ các câu hỏi",
  },
  lienHe: {
    tieuDe: "Nhắn shop",
    moDau: "Shop nhận đơn và trả lời qua khung chat, để hình duyệt, giá và ngày giao đều còn lưu lại cho cả hai bên.",
    kenhDe: "Chọn kênh bạn quen dùng",
    kenhTa: "Bấm vào thì web mở sẵn ô soạn tin. Bạn viết xong rồi gửi.",
    viecDe: "Bạn cần việc gì",
    viec: { hoi: "Hỏi về một món", rieng: "Làm riêng", nhieu: "Đặt nhiều món giống nhau", loi: "Báo món bị lỗi" },
  },
  lamRieng: {
    tieuDe: "In 3D theo yêu cầu",
    moDau:
      "Món bạn cần chưa có trên web thì gửi shop một tấm ảnh hoặc hình phác tay. Shop dựng hình, báo giá, bạn đồng ý rồi máy mới chạy. Nhận từ một cái.",
    formDe: "Kể cho shop nghe",
    nhanDe: "Bạn gửi được gì",
    nhan: [
      {
        de: "Ảnh chụp",
        ta: "Chụp ngang tầm món, thêm một tấm từ trên xuống. Để cạnh cây thước hoặc điện thoại cho shop đoán cỡ.",
      },
      { de: "Hình phác tay", ta: "Vẽ bút bi trên giấy cũng được, ghi chiều dài, chiều cao mong muốn." },
      {
        de: "Tệp 3D",
        ta: "STL, 3MF hoặc STEP. Tệp tải trên mạng thì gửi kèm link gốc để shop xem giấy phép có cho in bán không.",
      },
      { de: "Logo của bạn", ta: "Tệp SVG hoặc PDF thì nét nhất. Ảnh PNG nền trong cũng làm được." },
    ],
    giaDe: "Giá tính ra sao",
    gia: [
      "Tùy công dựng hình, cỡ món, lượng nhựa và số giờ máy chạy. Đặt nhiều cái giống nhau thì công dựng hình chỉ tính một lần.",
      "Shop báo giá trước khi bắt tay làm. Bạn thấy không hợp thì thôi.",
    ],
    khongDe: "Shop không nhận",
    khong: [
      "Nhân vật, logo, mẫu của người khác khi bạn chưa có quyền dùng.",
      "Vũ khí, bộ phận vũ khí và đồ dễ gây thương tích.",
      "Đồ đựng thức ăn, đồ chơi cho trẻ nhỏ.",
      "Đồ chịu lực lớn hoặc chịu nóng, như phụ tùng xe, đế nồi.",
    ],
    sanDe: "Có thể món đã có sẵn",
  },
  chinhSach: {
    nhap: "Bản nháp. Shop còn chỉnh điều khoản này trước khi mở bán.",
    khac: "Chính sách khác",
  },
  goiY: {
    capNhat: (ngay: string) => `Cập nhật ${ngay}`,
    thiepDe: "Mẫu lời chúc để viết thiệp",
    thiepTa: "Câu dài thì để trên thiệp. Bạn chép rồi sửa tên lại cho hợp.",
    khacDe: "Bài khác",
    mua: (dip: string) => `Xem món hợp ${dip.toLowerCase()}`,
  },
  veChungToi: {
    tieuDe: `Về ${thuongHieu.ten}`,
    moDau: `${thuongHieu.ten} làm đồ in 3D có tên người nhận: thẻ quà, bảng tên, móc khóa, hộp, đồ để nến. Mỗi món làm cho đúng một người, nên shop chỉ in sau khi bạn đã xem hình và đồng ý.`,
    tenDe: `Vì sao tên là ${thuongHieu.ten}`,
    lamDe: "Chữ được làm ra sao",
    lam: [
      {
        de: "Dựng chữ vào khối",
        ta: "Shop dựng tên của bạn ngay trong hình 3D của món, chỉnh nét và dấu tiếng Việt cho đủ dày để in được.",
      },
      {
        de: "Gửi hình cho bạn soát",
        ta: "Bạn xem đúng chữ, đúng dấu, đúng màu. Chưa ổn thì shop sửa, bạn đồng ý rồi máy mới chạy.",
      },
      {
        de: "In chữ cùng lúc với món",
        ta: "Máy đắp nhựa từng lớp mỏng, chữ nằm liền trong món. Đây là in 3D, không phải chạm tay hay khắc laser.",
      },
      {
        de: "Chà mép, chụp ảnh, gửi đi",
        ta: "Shop chụp món vừa làm cho bạn xem trước khi đóng gói.",
      },
    ],
    anhIn: "Đầu in đang chạy lớp nhựa màu cam đầu tiên",
    mauDe: "Mẫu lấy từ đâu",
    mau: [
      "Phần lớn món trên web dựa trên mẫu của các tác giả chia sẻ trên mạng, loại giấy phép cho in bán và cho chỉnh sửa. Shop làm phần chữ theo từng đơn.",
      "Trang món nào cũng ghi tên tác giả, link gốc và giấy phép. Shop không nhận in nhân vật, logo hay mẫu của người khác khi chưa được phép.",
    ],
    mauNut: "Xem nguồn từng mẫu và ảnh",
    giuDe: "Shop giữ những điều này",
    giu: [
      "Ghi giá ngay trên trang món, không bắt bạn nhắn tin mới biết giá.",
      "Nói trước điểm yếu của món: nhựa mềm khi nóng, chữ nhỏ quá thì không rõ, đồ dán keo cần nhẹ tay.",
      "Chỉ dùng tên và ảnh bạn gửi để làm món. Muốn đăng ảnh món của bạn thì shop hỏi trước.",
      "Không đăng đánh giá hay số đã bán khi chưa có thật.",
    ],
    khongDe: "Shop chưa làm",
    khong: [
      "Đồ đựng thức ăn và đồ chơi cho trẻ nhỏ.",
      "Đèn cắm điện. Mẫu đèn trên web chưa nhận đặt.",
      "Đồ chịu lực lớn hoặc chịu nóng, như phụ tùng xe, đế nồi.",
    ],
    nayDe: "Web đang ở bước nào",
    nay: "Web còn là bản xem thử. Ảnh món là ảnh bản in của tác giả mẫu, có ghi nhãn trên từng ảnh. Giá, cỡ và số ngày làm là dự kiến. Shop thay bằng ảnh và số thật sau khi in từng món.",
    hoiDe: "Bạn cần món nào",
    hoi: "Chọn một món rồi gõ tên để xem kiểu chữ. Chưa thấy món mình cần thì gửi shop một tấm ảnh hoặc hình phác tay.",
    nutMon: "Xem các món",
    nutRieng: "Kể món bạn cần",
  },
  nguonMau: {
    tieuDe: "Nguồn mẫu và ảnh",
    moDau:
      "Phần lớn món trên web in từ mẫu của các tác giả chia sẻ trên mạng, loại giấy phép cho in bán và cho chỉnh sửa. Trang này ghi tên từng người.",
    mauDe: "Mẫu in",
    mauTa: "Bấm tên mẫu để tới trang gốc của tác giả.",
    doiDe: "Shop đổi gì trên mẫu",
    doi: [
      "Thêm phần khắc tên, có chỗ thì đắp một mảng liền để chữ nằm vừa.",
      "Phóng to, thu nhỏ hoặc đổi màu theo món bạn đặt.",
      "Mẫu gốc ghi CC BY-SA thì tệp shop chỉnh cũng theo đúng giấy phép đó.",
      "Không tác giả nào ở đây bảo trợ hay liên kết với shop. Hỏi về món đã đặt thì bạn nhắn shop, đừng nhắn tác giả.",
    ],
    anhDe: "Ảnh",
    anhTa: "Ảnh món là ảnh bản in của chính tác giả mẫu. Các ảnh khác lấy từ Unsplash, theo Giấy phép Unsplash.",
    tacGiaDe: "Bạn là tác giả?",
    tacGiaTa:
      "Bạn muốn sửa cách ghi tên, đổi link, hoặc muốn shop thôi dùng mẫu và ảnh của bạn thì nhắn shop, shop sẽ sửa.",
  },
  danhSach: {
    moTa: "Các món khắc tên bạn đã lưu trên máy này, kèm chữ, màu và số lượng. Gửi shop một lần cho cả danh sách, không cần tài khoản.",
    ta: "Lưu trên máy này, không cần tài khoản. Gửi shop một lần cho cả danh sách.",
  },
} as const;

export type ChuTrang = Rong<typeof chuTrangVi>;
