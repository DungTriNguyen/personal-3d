import type { AnhDayDu } from "@/domain/mon";
import { chu } from "@/shared/config/chu-giao-dien";

const NHAN = { "xem-thu": chu.chung.hinhXemThu, "tac-gia": chu.chung.anhTacGia, tam: chu.chung.anhTam };

/** Ảnh không phải ảnh món thật thì phải ghi rõ trên ảnh (AGENTS.md). */
export function NhanAnh({ loai, trai }: { loai: AnhDayDu["loai"]; trai?: boolean }) {
  if (loai === "that") return null;
  return <span className={`nhan-anh ${trai ? "right-auto left-2" : ""}`}>{NHAN[loai]}</span>;
}
