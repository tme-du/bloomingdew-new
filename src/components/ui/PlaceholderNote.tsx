export function PlaceholderNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="border border-dashed border-[var(--accent)] bg-[#C9A88214] px-4 py-3 text-[0.8rem] leading-[1.7] text-[#5C5450]">
      {children}
    </p>
  );
}
