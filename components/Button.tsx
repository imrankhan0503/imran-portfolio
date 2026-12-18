type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "outline-dark";
  external?: boolean;
};

const styles = {
  primary: "bg-accent text-white hover:bg-accent-dark",
  secondary: "border border-edge bg-white text-ink hover:border-ink",
  light: "bg-white text-ink hover:bg-paper",
  "outline-dark": "border border-[#5a5e6b] text-white hover:border-white",
};

export default function Button({ href, children, variant = "primary", external }: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-11 items-center justify-center rounded-[10px] px-5 text-[15px] font-semibold no-underline transition-colors ${styles[variant]}`}
    >
      {children}
    </a>
  );
}
