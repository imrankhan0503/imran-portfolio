export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-tint px-2.5 py-1 text-[13px] font-medium text-tint-ink">
      {children}
    </span>
  );
}
