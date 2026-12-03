import { forwardRef } from "react";

/**
 * primary   gradient + glow. Only for the one main action of a view (hero Search, modal Pay).
 * secondary solid dark, no glow.
 * outline   transparent with a border, no glow.
 * light     solid white, for use on coloured bands.
 */
type Variant = "primary" | "secondary" | "outline" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold transition-[transform,background-color,border-color,box-shadow,color] duration-200 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-cyan";

const variants: Record<Variant, string> = {
  primary: "btn-primary text-white",
  secondary: "border border-white/15 bg-white/[0.08] text-white hover:bg-white/[0.14] hover:border-white/25",
  outline: "border border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/[0.04]",
  light: "bg-white text-ink hover:bg-white/90",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export function buttonClass(variant: Variant = "secondary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", size = "md", className = "", type = "button", ...props },
  ref,
) {
  return <button ref={ref} type={type} className={buttonClass(variant, size, className)} {...props} />;
});

export default Button;
