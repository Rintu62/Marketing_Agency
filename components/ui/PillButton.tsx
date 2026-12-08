import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "white";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  size?: "md" | "lg";
}

interface LinkButtonProps extends BaseProps {
  href: string;
  onClick?: () => void;
}

interface ActionButtonProps
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {
  href?: never;
}

const containerVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-brand-foreground hover:bg-brand-dark border border-brand hover:border-brand-dark shadow-soft",
  outline:
    "bg-card text-ink border border-line hover:border-brand-ink hover:text-brand-ink",
  white:
    "bg-white text-[#141A18] hover:bg-[#FAF9F6] border border-white shadow-soft",
};

const circleVariants: Record<ButtonVariant, string> = {
  primary: "bg-white text-[#1F5D4A]",
  outline: "bg-brand text-white",
  white: "bg-brand text-white",
};

export function PillButton(props: LinkButtonProps | ActionButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
  } = props;

  const baseClasses = cn(
    "group inline-flex items-center justify-center gap-3 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60 disabled:cursor-not-allowed",
    size === "md" ? "pl-5 pr-2 py-2 text-sm" : "pl-6 pr-2.5 py-2.5 text-sm sm:text-base",
    containerVariants[variant],
    className
  );

  const badge = (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
        circleVariants[variant]
      )}
    >
      <ArrowUpRight className="h-4 w-4 stroke-[2.2]" />
    </span>
  );

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} onClick={props.onClick} className={baseClasses}>
        <span>{children}</span>
        {badge}
      </Link>
    );
  }

  const {
    variant: _variant,
    size: _size,
    className: _className,
    children: _children,
    ...buttonProps
  } = props as ActionButtonProps;

  return (
    <button className={baseClasses} {...buttonProps}>
      <span>{children}</span>
      {badge}
    </button>
  );
}
