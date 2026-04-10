import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonAsButton = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  className?: string;
  href?: never;
};

type ButtonAsLink = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
  href: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gold-500 text-surface-950 hover:bg-gold-400 font-semibold",
  secondary:
    "border border-gold-500 text-gold-500 hover:bg-gold-500/10 font-medium",
  ghost:
    "text-cream-100 hover:text-gold-400 hover:bg-surface-700/50 font-medium",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm tracking-wide transition-colors duration-200";
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if ("href" in props && props.href) {
    const { href, target, rel, onClick } = props;
    if (href.startsWith("http")) {
      return (
        <a href={href} target={target} rel={rel} onClick={onClick} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  const { ...buttonProps } = props as ButtonAsButton;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
