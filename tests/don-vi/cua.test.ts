import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT } from "jose";
import { describe, expect, it } from "vitest";
import { cungNguon, diaChiNhom, vaoCua } from "../../worker/cua";

const NHOM = "https://nhom-thu.cloudflareaccess.com";
const env = { ACCESS_TEAM: "nhom-thu", ACCESS_AUD: "aud-1", QUAN_TRI_EMAIL: "Chu@Vi-du.vn, hai@vi-du.vn" };
const cap = await generateKeyPair("RS256");
const la = await generateKeyPair("RS256");
const layKhoa = () => createLocalJWKSet({ keys: [] });
const khoa = await exportJWK(cap.publicKey);
const dung = () => createLocalJWKSet({ keys: [{ ...khoa, alg: "RS256", kid: "a" }] });

const the = (doi: { email?: unknown; aud?: string; iss?: string; han?: string; ky?: CryptoKey } = {}) =>
  new SignJWT({ email: "email" in doi ? doi.email : "chu@vi-du.vn" })
    .setProtectedHeader({ alg: "RS256", kid: "a" })
    .setIssuer(doi.iss ?? NHOM)
    .setAudience(doi.aud ?? "aud-1")
    .setIssuedAt()
    .setExpirationTime(doi.han ?? "5m")
    .sign(doi.ky ?? cap.privateKey);
const goi = (jwt?: string, url = "https://vi-du.vn/quan-tri/api/nhap") =>
  new Request(url, jwt ? { headers: { "cf-access-jwt-assertion": jwt } } : {});

describe("cửa vào trang quản trị", () => {
  it("đúng email trong danh sách, thẻ còn hạn thì vào được", async () => {
    expect(await vaoCua(goi(await the()), env, dung)).toEqual({ nguoi: "chu@vi-du.vn" });
  });
  it.each([
    ["không có thẻ", async () => undefined],
    ["email lạ", () => the({ email: "la@vi-du.vn" })],
    ["thẻ không có email", () => the({ email: undefined })],
    ["thẻ của ứng dụng khác", () => the({ aud: "aud-2" })],
    ["thẻ của nhóm khác", () => the({ iss: "https://khac.cloudflareaccess.com" })],
    ["thẻ hết hạn", () => the({ han: "-1m" })],
    ["thẻ ký bằng khóa khác", () => the({ ky: la.privateKey })],
    ["chữ bậy", async () => "abc"],
  ])("%s thì không vào được", async (_, tao) => {
    expect(await vaoCua(goi(await tao()), env, dung)).toEqual({ loi: "khong-duoc-vao" });
  });
  it("thiếu một biến là đóng cửa, không có biến nào mở sẵn", async () => {
    const jwt = await the();
    for (const k of Object.keys(env))
      expect(await vaoCua(goi(jwt), { ...env, [k]: "" }, dung)).toEqual({ loi: "chua-cai" });
  });
  it("chế độ chạy thử chỉ có tác dụng ở localhost", async () => {
    const thu = { QUAN_TRI_THU: "1" };
    expect(await vaoCua(goi(undefined, "http://localhost:8787/quan-tri/api/nhap"), thu, layKhoa)).toMatchObject({
      thu: true,
    });
    expect(await vaoCua(goi(), thu, layKhoa)).toEqual({ loi: "chua-cai" });
    expect(await vaoCua(goi(undefined, "http://localhost:8787/"), {}, layKhoa)).toEqual({ loi: "chua-cai" });
  });
  it("nhận ba cách ghi tên nhóm, không nhận tên miền lạ", () => {
    for (const g of ["nhom-thu", "nhom-thu.cloudflareaccess.com", " https://nhom-thu.cloudflareaccess.com/ "])
      expect(diaChiNhom(g)).toBe(NHOM);
    expect(diaChiNhom("vi-du.vn")).toBeNull();
    expect(diaChiNhom("")).toBeNull();
  });
  it("lệnh ghi phải đến từ chính web", () => {
    const voi = (origin?: string) => new Request("https://vi-du.vn/x", origin ? { headers: { origin } } : {});
    expect(cungNguon(voi("https://vi-du.vn"))).toBe(true);
    expect(cungNguon(voi("https://khac.vn"))).toBe(false);
    expect(cungNguon(voi())).toBe(false);
  });
});
