import { describe, expect, it } from "vitest";
import { getKho } from "@/data";
import { dipLenGoogle, monLenGoogle, trangChungLenGoogle } from "@/domain/len-google";

const mon = (demo: boolean, trangThai: "nhan-dat" | "sap-co" = "nhan-dat", dip = ["tet"]) => ({
  slug: "a",
  demo,
  trangThai,
  dip,
});

describe("trang nào được lên Google", () => {
  it("món mẫu không bao giờ lên", () => {
    expect(monLenGoogle(mon(true))).toBe(false);
    expect(monLenGoogle(mon(false))).toBe(true);
  });
  it("dịp cần ba món thật đang nhận đặt", () => {
    const that = mon(false);
    expect(dipLenGoogle("tet", [that, that, that])).toBe(true);
    expect(dipLenGoogle("tet", [that, that, mon(true)])).toBe(false);
    expect(dipLenGoogle("tet", [that, that, mon(false, "sap-co")])).toBe(false);
    expect(dipLenGoogle("8-3", [that, that, that])).toBe(false);
  });
  it("trang chủ chờ có ít nhất một món thật", () => {
    expect(trangChungLenGoogle([mon(true)])).toBe(false);
    expect(trangChungLenGoogle([mon(true), mon(false)])).toBe(true);
  });
});

describe("thứ tự món ở trang dịp", () => {
  it("trang Tết mở đầu bằng chữ Phúc", async () => {
    expect((await getKho().monCuaDip("tet"))[0]?.slug).toBe("chu-phuc-khac-ten");
  });
  it("món sắp có luôn đứng sau món nhận đặt", async () => {
    for (const d of await getKho().dsDip()) {
      const tt = (await getKho().monCuaDip(d.slug)).map((m) => m.trangThai);
      expect(tt).toEqual([...tt].sort());
    }
  });
});
