import type { KieuKhac } from "./mon";

export type LuaChon = { chu: string; kieu: KieuKhac; mau: string; soLuong: number };

export const SO_LUONG_TOI_DA = 99;

export function dinhDangTien(dong: number): string {
  return `${dong.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}đ`;
}

export function kepSoLuong(n: number): number {
  return Number.isFinite(n) ? Math.min(SO_LUONG_TOI_DA, Math.max(1, Math.trunc(n))) : 1;
}

export function donGia(mon: { gia: number; kieu: { id: KieuKhac; cong: number }[] }, kieu: KieuKhac): number {
  return mon.gia + (mon.kieu.find((k) => k.id === kieu)?.cong ?? 0);
}

export function tamTinh(mon: { gia: number; kieu: { id: KieuKhac; cong: number }[] }, chon: LuaChon): number {
  return donGia(mon, chon.kieu) * kepSoLuong(chon.soLuong);
}

export function hienGia(mon: { gia: number; giaTu: boolean }): string {
  return `${mon.giaTu ? "từ " : ""}${dinhDangTien(mon.gia)}`;
}

export function hienSoNgay([it, nhieu]: readonly [number, number]): string {
  return it === nhieu ? `${it} ngày` : `${it} đến ${nhieu} ngày`;
}
