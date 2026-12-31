import { SIZE_GUIDE, SIZE_GUIDE_NOTE } from "@/data/site";

function cell(value: number | null) {
  return value == null ? "To confirm" : `${value}"`;
}

export function SizeGuideTable() {
  return (
    <div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b-2 border-[var(--secondary)]">
            {["Size", "Bust", "Waist", "Hip"].map((heading) => (
              <th key={heading} className="px-3 py-3 text-left text-[0.72rem] font-normal uppercase tracking-[0.12em] text-[var(--muted)]">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SIZE_GUIDE.map((row, index) => (
            <tr key={row.size} className="border-b border-[var(--secondary)]" style={{ background: index % 2 === 0 ? "#FFFFFF" : "#F9F6F3" }}>
              <th className="px-3 py-3 text-left text-[0.88rem]">{row.size}</th>
              <td className="px-3 py-3 text-[0.88rem] text-[#5C5450]">{cell(row.bust)}</td>
              <td className="px-3 py-3 text-[0.88rem] text-[#5C5450]">{cell(row.waist)}</td>
              <td className="px-3 py-3 text-[0.88rem] text-[#5C5450]">{cell(row.hip)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-[0.8rem] leading-[1.7] text-[var(--muted)]">{SIZE_GUIDE_NOTE}</p>
    </div>
  );
}
