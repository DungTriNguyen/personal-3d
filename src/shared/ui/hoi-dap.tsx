import type { HoiDap as Muc } from "@/domain/mon";

export function HoiDap({ ds }: { ds: Muc[] }) {
  return (
    <div className="border-t border-ke">
      {ds.map((m) => (
        <details key={m.hoi} className="gap-mo">
          <summary>{m.hoi}</summary>
          <p>{m.dap}</p>
        </details>
      ))}
    </div>
  );
}
