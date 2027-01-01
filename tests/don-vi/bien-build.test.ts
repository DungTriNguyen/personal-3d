import { describe, expect, it } from "vitest";
import { docBienBuild, kiemNguoiBan } from "../../scripts/bien-build";
import { thieuNguoiBan } from "@/domain/nguoi-ban";

const cloudflare = (nhanh: string) => ({ WORKERS_CI: "1", WORKERS_CI_BRANCH: nhanh });

describe("biến lúc build", () => {
  it("bản chính thiếu SITE_URL hoặc DEPLOY_ENV thì dừng", () => {
    expect(() => docBienBuild({})).toThrow("Thiếu SITE_URL");
    expect(() => docBienBuild(cloudflare("main"))).toThrow("Thiếu SITE_URL");
    expect(() => docBienBuild({ ...cloudflare("main"), SITE_URL: "https://vi-du.vn" })).toThrow("DEPLOY_ENV");
  });

  it("chỉ thiếu tên nhánh thì vẫn coi là bản chính", () => {
    expect(() => docBienBuild({ WORKERS_CI: "1" })).toThrow("Thiếu SITE_URL");
  });

  it("nhánh thử trên Cloudflare thiếu biến thì build được và chặn Google", () => {
    expect(docBienBuild(cloudflare("feat/thu"))).toEqual({
      SITE_URL: "http://localhost:3000",
      DEPLOY_ENV: "preview",
    });
  });

  it("nhánh thử có biến thì dùng biến đó, ghi sai vẫn dừng", () => {
    expect(docBienBuild({ ...cloudflare("feat/thu"), SITE_URL: "https://vi-du.vn/" }).SITE_URL).toBe(
      "https://vi-du.vn",
    );
    expect(() => docBienBuild({ ...cloudflare("feat/thu"), SITE_URL: "vi-du.vn" })).toThrow("SITE_URL");
    expect(() => docBienBuild({ ...cloudflare("feat/thu"), DEPLOY_ENV: "prod" })).toThrow("DEPLOY_ENV");
  });

  it("bản cho lên Google phải là https", () => {
    expect(() => docBienBuild({ SITE_URL: "http://vi-du.vn", DEPLOY_ENV: "production" })).toThrow("https://");
    expect(docBienBuild({ SITE_URL: "https://vi-du.vn", DEPLOY_ENV: "production" })).toEqual({
      SITE_URL: "https://vi-du.vn",
      DEPLOY_ENV: "production",
    });
  });
});

describe("thông tin người bán", () => {
  const du = { ten: "Hộ kinh doanh Thử", diaChi: "1 Đường Thử, Phường Thử", maSoThue: "0123456789" };
  it("bản thật thiếu mục nào thì dừng và nói rõ mục đó", () => {
    expect(() => kiemNguoiBan({ ten: null, diaChi: null, maSoThue: null }, "production")).toThrow(
      "ten, diaChi, maSoThue",
    );
    expect(() => kiemNguoiBan({ ...du, diaChi: "  " }, "production")).toThrow(/: diaChi$/);
    expect(() => kiemNguoiBan(du, "production")).not.toThrow();
  });
  it("bản thử để trống được", () => {
    expect(() => kiemNguoiBan({ ten: null, diaChi: null, maSoThue: null }, "preview")).not.toThrow();
  });
  it("mã số thuế có 10 số, 10 số kèm đuôi chi nhánh, hoặc 12 số", () => {
    for (const ma of ["0123456789", "0123456789-001", "012345678901"])
      expect(thieuNguoiBan({ ...du, maSoThue: ma })).toEqual([]);
    for (const ma of ["123", "01234567890", "0123456789-1", "abc"])
      expect(thieuNguoiBan({ ...du, maSoThue: ma })).toEqual(["maSoThue"]);
  });
});
