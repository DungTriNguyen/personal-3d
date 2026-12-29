import { chu } from "@/shared/config/chu-giao-dien";

/** Bảng nhựa: màn hẹp thì mỗi loại thành một khối, màn rộng mới thành bảng. */
export function BangNhua() {
  const { nhuaCot: cot, nhuaBang: bang } = chu.trangChu;
  return (
    <table className="bang-nhua w-full border-collapse">
      <thead>
        <tr>
          {cot.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {bang.map(([loai, ...o]) => (
          <tr key={loai}>
            <th scope="row">{loai}</th>
            {o.map((x, i) => (
              <td key={cot[i + 1]} data-cot={cot[i + 1]}>
                {x}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
