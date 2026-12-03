import Link from "next/link";
import React from "react";

import cn from "@/lib/cn";
import { ChevronLeft } from "lucide-react";

/**
 * Tipografia padrão dos títulos de funcionalidade: Poppins, Bold, 32px.
 * Use esta constante quando o título não puder usar o componente PageTitle.
 */
export const pageTitleClassName =
  "font-poppins text-[32px] font-bold leading-tight";

/** Tipografia padrão do link "Voltar": Poppins, SemiBold, 20px. */
export const backLinkClassName = "font-poppins text-xl font-semibold";

/**
 * Botões de navegação entre etapas (Voltar, Continuar, Finalizar).
 * Mesma tipografia do "Voltar" para manter o par de botões equilibrado.
 */
export const navButtonClassName = backLinkClassName;

const backLinkWrapperClassName =
  "flex w-fit items-center gap-2 text-black transition-all hover:underline";

interface PageTitleProps {
  children: React.ReactNode;
  /** Quando informado, o título vira um link de voltar com seta. */
  backHref?: string;
  as?: "h1" | "h2" | "h3";
  /** Classes do elemento raiz (o link de voltar, se houver). */
  className?: string;
}

export function PageTitle({
  children,
  backHref,
  as: Heading = "h2",
  className
}: PageTitleProps) {
  if (!backHref) {
    return (
      <Heading className={cn(pageTitleClassName, "text-black", className)}>
        {children}
      </Heading>
    );
  }

  return (
    <Link href={backHref} className={cn(backLinkWrapperClassName, className)}>
      <ChevronLeft size={24} strokeWidth={4} className="shrink-0" />
      <Heading className={pageTitleClassName}>{children}</Heading>
    </Link>
  );
}

interface BackLinkProps {
  href: string;
  /** Texto do link. Padrão: "Voltar". */
  children?: React.ReactNode;
  className?: string;
}

/** Link "Voltar" com seta, usado em páginas sem título próprio. */
export function BackLink({
  href,
  children = "Voltar",
  className
}: BackLinkProps) {
  return (
    <Link href={href} className={cn(backLinkWrapperClassName, className)}>
      <ChevronLeft size={24} strokeWidth={4} className="shrink-0" />
      <span className={backLinkClassName}>{children}</span>
    </Link>
  );
}
