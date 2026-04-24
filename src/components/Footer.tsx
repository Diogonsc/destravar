import { PageContainer } from "@/components/PageContainer"

const links = [
  { href: "#", label: "Termos de uso" },
  { href: "#", label: "Política de privacidade" },
  { href: "#", label: "Contato" },
] as const

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background py-10">
      <PageContainer>
        <nav
          className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-10"
          aria-label="Rodapé"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-manrope text-sm text-muted-foreground underline-offset-4 transition hover:text-foreground hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Destravar. Todos os direitos reservados.
        </p>
      </PageContainer>
    </footer>
  )
}
