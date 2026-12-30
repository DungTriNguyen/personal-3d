import type { ChuTrang } from "./chu-trang";
import { thuongHieu } from "./brand";

/** Bản tiếng Anh của chu-trang.ts. */
export const chuTrangEn: ChuTrang = {
  trangChu: {
    moTa: "Jewellery boxes, tealight holders, vases, name plates and keychains, 3D printed with a name. Type it, see the lettering, message us to order one.",
  },
  tatCaMon: {
    tieuDe: "Personalised 3D printed gifts",
    moTa: "Every item we can put a name on: name plates, jewellery boxes, tealight holders, vases, keychains. Each has a price, size, lead time and a lettering preview.",
  },
  xem: {
    moTa: (ten) =>
      `Preview of the ${ten.toLowerCase()} with the name, style and colour already chosen. The link opens this exact version, with a reference code.`,
  },
  cachDat: {
    tieuDe: "How to order a personalised item",
    moDau:
      "Tell us three things: which item, what text, and when you need it. The machine starts only after you have seen the image and agreed.",
    buocDe: "The steps",
    buoc: (coc, sua, giao) => [
      {
        de: "Pick an item, type the text",
        ta: "Open an item, type a name, choose a style and a colour. The preview changes as you type and warns you if the text is too long.",
      },
      {
        de: "Send us the message",
        ta: "The site writes a message with all your choices and a reference code. Send it on the chat app you use.",
      },
      {
        de: "Check the approval image",
        ta: `We send an image, the price and the delivery date. Check every accent. ${sua} rounds of changes are free.`,
      },
      {
        de: "Pay the deposit",
        ta: `A ${coc}% deposit after you approve the image. The machine starts once we receive it, and until then you can still cancel for a full refund.`,
      },
      {
        de: "See a photo of the real item",
        ta: "When it is done we send you a photo of your item. You pay the rest only once you are happy with it.",
      },
      {
        de: "Receive it",
        ta: `We ship it, usually ${giao} to arrive. You already know the delivery fee from when you ordered.`,
      },
    ],
    ngayDe: "How long each item takes",
    ngayTa: (giao) => `Counted from when you approve the image. Add ${giao} for delivery.`,
    ngayCot: ["Item", "Made in", "Price"],
    hanDe: "Order cutoffs by occasion",
    hanTa:
      "Close to a holiday the printers are full and couriers are overloaded, so we stop taking orders a few days early. Gifts without a date can be ordered any time.",
    guiDe: "What to send so we can answer right away",
    gui: [
      "The item name or a preview link from this site.",
      "The text to engrave, with all accents and the right capitals.",
      "The quantity. For several names, one name per line.",
      "The date you need it, and the city or province it goes to.",
    ],
    themDe: "Read before you pay a deposit",
    nut: "See the items",
  },
  hoiDap: {
    tieuDe: "Questions and answers",
    moDau: "What people usually ask before ordering. If your question is not here, message us.",
    nhom: {
      "dat-hang": "Ordering",
      "chu-khac": "Text and engraving",
      nhua: "Plastic and care",
      "giao-doi": "Delivery and returns",
    },
    xemThem: "See all questions",
  },
  lienHe: {
    tieuDe: "Message us",
    moDau:
      "We take orders and answer in the chat, so the approval image, the price and the delivery date stay on record for both of us.",
    kenhDe: "Pick the app you use",
    kenhTa: "Tap one and a message box opens. Write what you need, then send it.",
    viecDe: "What is it about",
    viec: {
      hoi: "Ask about an item",
      rieng: "Order something custom",
      nhieu: "Order several of the same item",
      loi: "Report a problem",
    },
  },
  lamRieng: {
    tieuDe: "Custom 3D printing",
    moDau:
      "If the item you need is not on the site, send us a photo or a hand sketch. We model it and quote a price, and print only after you agree. One piece is fine.",
    formDe: "Tell us about it",
    nhanDe: "What you can send",
    nhan: [
      {
        de: "Photos",
        ta: "Take one at the height of the object and one from above. Put a ruler or a phone next to it so we can judge the size.",
      },
      { de: "A hand sketch", ta: "Pen on paper is fine. Write down the length and height you want." },
      {
        de: "A 3D file",
        ta: "STL, 3MF or STEP. If you downloaded it, send the original link too so we can check that the licence allows selling prints.",
      },
      { de: "Your logo", ta: "SVG or PDF is sharpest. A PNG with a transparent background also works." },
    ],
    giaDe: "How we price it",
    gia: [
      "It depends on modelling work, size, amount of plastic and machine hours. For several identical pieces, the modelling is charged once.",
      "You get a quote before we start. If it does not suit you, just say no.",
    ],
    khongDe: "What we do not make",
    khong: [
      "Other people's characters, logos or designs without permission.",
      "Weapons, weapon parts and anything likely to injure someone.",
      "Food containers and toys for small children.",
      "Parts under heavy load or heat, such as vehicle parts and pot stands.",
    ],
    sanDe: "We may already have it",
  },
  chinhSach: {
    nhap: "Draft. We may still change these terms before we open.",
    khac: "Other policies",
  },
  goiY: {
    capNhat: (ngay) => `Updated ${ngay}`,
    thiepDe: "Longer wishes for the card",
    thiepTa: "Long text belongs on the card. Copy one and change the names.",
    khacDe: "Other guides",
    mua: () => "See the gifts for this occasion",
  },
  veChungToi: {
    tieuDe: `About ${thuongHieu.ten}`,
    moDau: `${thuongHieu.ten} makes 3D printed things with a person's name on them: gift tags, name plates, keychains, boxes and candle holders. Each piece is for one person, so we only print after you have seen the drawing and said yes.`,
    tenDe: `Why the name ${thuongHieu.ten}`,
    lamDe: "How the letters are made",
    lam: [
      {
        de: "We build the name into the model",
        ta: "Your name goes straight into the 3D model of the item. We adjust the strokes and Vietnamese accents so they are thick enough to print.",
      },
      {
        de: "You check the drawing",
        ta: "Look at the spelling, the accents and the colour. If something is off we fix it, and the printer starts only after you agree.",
      },
      {
        de: "Letters print with the item",
        ta: "The printer lays down thin layers of plastic, so the letters are part of the piece. This is 3D printing, not hand carving or laser engraving.",
      },
      {
        de: "Tidy the edges, take a photo, send it",
        ta: "We photograph the finished piece for you to see before we pack it.",
      },
    ],
    anhIn: "Print head laying down the first layer of orange plastic",
    mauDe: "Where the designs come from",
    mau: [
      "Most items here are based on designs shared online under licences that allow selling prints and making changes. We set the lettering for each order.",
      "Every item page names the designer, the original link and the licence. We do not print characters, logos or other people's designs without permission.",
    ],
    mauNut: "See the credit for each design and photo",
    giuDe: "What we stick to",
    giu: [
      "Prices are on the item page. You do not have to message us to find out.",
      "We tell you the weak points first: plastic softens in heat, tiny letters are hard to read, glued parts need a gentle hand.",
      "Names and photos you send are used only to make your item. If we want to post a picture of it, we ask first.",
      "No reviews or sales numbers until there are real ones.",
    ],
    khongDe: "What we do not make yet",
    khong: [
      "Food containers and toys for small children.",
      "Plug-in lamps. The lamp shown here is not open for orders.",
      "Parts that carry heavy loads or heat, such as car parts or pot stands.",
    ],
    nayDe: "Where the site is now",
    nay: "This site is still a preview. Item photos show the designers' own prints and are labelled as such. Prices, sizes and lead times are estimates. We replace them with our own photos and figures as we print each item.",
    hoiDe: "What do you need",
    hoi: "Pick an item and type a name to see the lettering. If nothing fits, send us a photo or a sketch.",
    nutMon: "See all items",
    nutRieng: "Tell us what you need",
  },
  nguonMau: {
    tieuDe: "Design and photo credits",
    moDau:
      "Most items on this site are printed from designs shared online under licences that allow selling prints and making changes. This page names each designer.",
    mauDe: "Designs",
    mauTa: "Tap a design name to open the designer's original page.",
    doiDe: "What we change",
    doi: [
      "We add the name, and sometimes fill in a flat area so the text has room.",
      "We scale the item up or down or change the colour to match your order.",
      "If the original is under CC BY-SA, our edited file is under that same licence.",
      "None of the designers here endorse or are connected with us. For questions about an order, message us, not the designer.",
    ],
    anhDe: "Photos",
    anhTa: "Item photos show the designers' own prints. Other pictures come from Unsplash, under the Unsplash License.",
    tacGiaDe: "Are you one of the designers?",
    tacGiaTa:
      "If you want your credit changed, a link updated, or your design and photos taken down, message us and we will do it.",
  },
  danhSach: {
    moTa: "Personalised items you saved on this device, with the text, colour and quantity. Send the whole list to us in one message, no account needed.",
    ta: "Saved on this device, no account needed. Send the whole list to us in one message.",
  },
};
