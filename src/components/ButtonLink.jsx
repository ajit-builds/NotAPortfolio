import { ArrowRight } from "lucide-react";

const styles = {
  primary:
    "bg-white text-ink shadow-glow hover:bg-zinc-200 focus-visible:outline-white",
  secondary:
    "border border-white/12 bg-white/[0.04] text-white hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-violet",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon: Icon = ArrowRight,
  external = false,
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${styles[variant]}`}
    >
      <span>{children}</span>
      <Icon className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5" />
    </a>
  );
}
