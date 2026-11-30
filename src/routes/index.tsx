import { buttonVariants } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { BrandLogo, BrandName, BRAND_NAME } from "@/components/brand";
import { LanguageSwitcher } from "@/i18n/switcher";
import { LegalLinks } from "@/components/legal-links";
import {
  BudgetCalculator,
  ChecklistDemo,
  Faq,
  MentalLoad,
  SeatingDemo,
  TimelineDemo,
} from "@/components/landing/interactivos";
import { t as tr, useI18n } from "@/i18n";
import { OfferBanner } from "@/components/offer-banner";
import { BASE_PRICE, OFFER, withPrice } from "@/lib/pricing";
import { usePricing } from "@/lib/pricing-context";

export const Route = createFileRoute("/")({
  // Título, descripción y vista previa al compartir: los pone __root.tsx con el precio del momento.
  component: Index,
});

// Solo lo que la app hace de verdad.
const features = [
  { num: "01", tag: "Checklist", title: "Checklist por etapas", text: "Desde 12 meses antes hasta el gran día, con responsable y notas en cada tarea.", free: true },
  { num: "02", tag: "Presupuesto", title: "Presupuesto claro", text: "Estimado, gasto real, pagado y pendiente por partidas, sin sorpresas." },
  { num: "03", tag: "Fincas", title: "Comparador de fincas", text: "Precio, capacidad, extras, pros y contras de cada lugar, uno al lado del otro." },
  { num: "04", tag: "Invitados", title: "Invitados y mesas", text: "Confirmaciones, acompañantes y un plano de mesas donde sentar a cada invitado." },
  { num: "05", tag: "Confirmaciones", title: "Confirmaciones online", text: "Cada invitado confirma desde un enlace, también por WhatsApp: asistencia, acompañantes y alergias van directos a vuestra lista." },
  { num: "06", tag: "Menú", title: "Menú y catering", text: "Menús cerrados con sus platos, bebida y barra libre, con el total calculado." },
  { num: "07", tag: "Proveedores", title: "Proveedores", text: "Contacto, precio, señal pagada, contrato y estado de cada proveedor." },
  { num: "08", tag: "Cronograma", title: "El gran día, hora a hora", text: "Desde la peluquería hasta el primer baile, con quién se encarga de qué.", free: true },
  { num: "09", tag: "Móvil", title: "En el móvil y el ordenador", text: "Es una web: entráis desde cualquier dispositivo, sin instalar nada." },
  { num: "10", tag: "Regalo", title: "Plantilla en Excel de regalo", text: "Al comprar el plan os regalamos nuestro planificador completo en hoja de cálculo.", gift: true },
];

const included = [
  "Checklist completo por etapas",
  "Presupuesto detallado por partidas",
  "Comparador de fincas",
  "Lista de invitados y plano de mesas",
  "Menú y catering",
  "Fichas de proveedores",
  "Cronograma del gran día",
];

function Index() {
  const { t: tr } = useI18n();
  const pricing = usePricing();
  // Los enlaces de los correos (confirmar, enlace mágico, contraseña) pueden llegar aquí
  // con la sesión en la dirección (#access_token=...). Los pasamos a /auth, que sabe leerlos.
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes("access_token") || hash.includes("error_description")) {
      window.location.replace(`/auth${hash}`);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background font-body text-foreground antialiased">
      <OfferBanner />
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-line bg-background/85 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-2 sm:gap-4 sm:px-6">
          <div className="flex min-w-0 flex-col justify-self-start">
            <BrandName />
            <span className="hidden font-mono text-2xs uppercase tracking-[0.25em] text-muted-foreground sm:inline">
              {withPrice(tr("Plan · 37€"), pricing)}
            </span>
          </div>
          <BrandLogo />
          <div className="flex items-center gap-3 justify-self-end sm:gap-6">
          <LanguageSwitcher />
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground lg:flex">
            <a href="#funciones" className="transition-colors hover:text-foreground">
              {tr("Funciones")}
            </a>
            <a href="#pruebalo" className="transition-colors hover:text-foreground">
              {tr("Pruébalo")}
            </a>
            <a href="#precio" className="transition-colors hover:text-foreground">
              {tr("Precio")}
            </a>
            <Link to="/regalar" className="text-clay-ink transition-colors hover:text-foreground">
              🎁 {tr("Regalar")}
            </Link>
          </nav>
          <Link
            to="/auth"
            className={buttonVariants()}
          >
            {tr("Empezar")}
          </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-10 pt-16 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <div className="mb-6 font-mono text-2xs uppercase tracking-[0.28em] text-clay-ink">
              {tr("Para los novios · Todo en un solo plan")}
            </div>
            <h1
              className="text-balance font-display text-6xl leading-[0.95] tracking-tight md:text-7xl"
              style={{ animation: "rise 700ms var(--ease-soft) both" }}
            >
              {tr("La boda,")} <em className="italic text-clay-ink">{tr("ordenada")}</em>
              <br />
              {tr("desde el primer día.")}
            </h1>
            <p
              className="mt-6 max-w-[34ch] text-pretty text-lg text-muted-foreground"
              style={{ animation: "rise 700ms var(--ease-soft) both", animationDelay: "120ms" }}
            >
              {tr("Todo el plan de vuestra boda en un solo sitio: checklist, presupuesto, invitados y proveedores. Para los dos, y también desde el móvil.")}
            </p>
            <div
              className="mt-8 flex flex-wrap items-center gap-4"
              style={{ animation: "rise 700ms var(--ease-soft) both", animationDelay: "220ms" }}
            >
              <Link
                to="/auth"
                className={buttonVariants({ size: "lg" })}
              >
                {tr("Crear mi cuenta gratis")}
              </Link>
              <a
                href="#pruebalo"
                className="text-sm font-medium text-foreground underline decoration-clay/40 underline-offset-4 transition-colors hover:decoration-clay"
              >
                {tr("Ver cómo funciona")}
              </a>
            </div>
            <p
              className="mt-4 max-w-[44ch] text-pretty text-sm text-muted-foreground"
              style={{ animation: "rise 700ms var(--ease-soft) both", animationDelay: "250ms" }}
            >
              {withPrice(tr("Gratis: Resumen, Checklist y Cronograma. El plan completo, 37€ una sola vez, solo si te convence."), pricing)}
            </p>
            <Link
              to="/regalar"
              className="group mt-6 inline-flex max-w-full items-center gap-3 rounded-2xl bg-clay-soft py-2.5 pl-3 pr-4 text-sm ring-1 ring-clay/50 transition-colors hover:bg-clay/40"
              style={{ animation: "rise 700ms var(--ease-soft) both", animationDelay: "270ms" }}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-background text-base" aria-hidden>
                🎁
              </span>
              <span className="min-w-0">
                <span className="font-medium">{tr("¿Se casa alguien que quieres?")}</span>{" "}
                <span className="text-muted-foreground">{tr("Regálale el plan con una tarjeta regalo")}</span>
              </span>
              <span className="shrink-0 text-clay-ink transition-transform group-hover:translate-x-0.5" aria-hidden>
                →
              </span>
            </Link>
            <div
              className="mt-8 flex items-center gap-6 font-mono text-2xs uppercase tracking-[0.18em] text-muted-foreground"
              style={{ animation: "rise 700ms var(--ease-soft) both", animationDelay: "320ms" }}
            >
              <span>{tr("Pago único")}</span>
              <span className="h-px w-6 bg-line" />
              <span>🎁 {tr("Plantilla Excel de regalo")}</span>
            </div>
          </div>

          {/* Product preview */}
          <div
            className="relative"
            style={{ animation: "rise 800ms var(--ease-soft) both", animationDelay: "160ms" }}
          >
            <div className="rounded-2xl bg-panel p-5 ring-1 ring-foreground/5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-2xs uppercase tracking-[0.2em] text-muted-foreground">
                  {tr("Panel · Elena & Marcos")}
                </span>
                <span className="font-mono text-2xs text-clay-ink">{tr("Día −142")}</span>
              </div>
              <div className="mb-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-clay-soft p-3">
                  <div className="font-mono text-2xs uppercase tracking-[0.15em] text-muted-foreground">
                    {tr("Presupuesto")}
                  </div>
                  <div className="mt-1 font-display text-2xl font-semibold">8.240€</div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-clay/15">
                    <div className="h-full w-[68%] rounded-full bg-clay" />
                  </div>
                </div>
                <div className="rounded-xl bg-clay-soft p-3">
                  <div className="font-mono text-2xs uppercase tracking-[0.15em] text-muted-foreground">
                    {tr("Invitados")}
                  </div>
                  <div className="mt-1 font-display text-2xl font-semibold">
                    128 <span className="text-base text-muted-foreground">/160</span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-clay/15">
                    <div className="h-full w-[80%] rounded-full bg-clay" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 rounded-lg bg-background px-3 py-2.5">
                  <span className="size-4 rounded-full bg-clay/80" />
                  <span className="text-sm">{tr("Florista · confirmada")}</span>
                  <span className="ml-auto font-mono text-2xs text-muted-foreground">
                    {tr("Jun 12")}
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-background px-3 py-2.5">
                  <span className="size-4 rounded-full border border-clay/50" />
                  <span className="text-sm">{tr("Sala · por confirmar")}</span>
                  <span className="ml-auto font-mono text-2xs text-muted-foreground">
                    {tr("Jun 20")}
                  </span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-xl bg-clay-ink px-4 py-3 text-background sm:block">
              <div className="font-mono text-2xs uppercase tracking-[0.2em] opacity-60">
                {tr("Este mes")}
              </div>
              <div className="font-display text-xl font-semibold">{tr("3 tareas pendientes")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider index */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 font-mono text-2xs uppercase tracking-[0.25em] text-muted-foreground">
          <span>{tr("(a) La boda en tu cabeza")}</span>
          <span className="hidden sm:inline">{tr("(b) Pruébalo")}</span>
          <span className="hidden sm:inline">{tr("(c) Precio")}</span>
          <span>{tr("(d) Preguntas")}</span>
        </div>
      </div>

      <MentalLoad />

      {/* Features */}
      <section id="funciones" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
        <div className="mb-12 max-w-xl">
          <h2 className="text-balance font-display text-4xl tracking-tight md:text-5xl">
            {tr("Todo lo que hay que tener en cuenta, en orden.")}
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            {tr("Cada sección pensada para que nada se escape entre la pedida y el gran día.")}
          </p>
        </div>
        <div className="grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-foreground/5 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.num} className={f.gift ? "relative bg-clay-soft p-7 md:col-span-3" : "bg-panel p-7"}>
              {f.gift && <span className="absolute right-6 top-6 text-2xl" aria-hidden>🎁</span>}
              <div className="mb-4 flex items-center gap-3 font-mono text-2xs uppercase tracking-[0.2em] text-clay-ink">
                <span>
                  {f.num} — {tr(f.tag)}
                </span>
                {"free" in f && f.free && (
                  <span className="rounded-full bg-clay-soft px-2 py-0.5 tracking-[0.14em] text-foreground ring-1 ring-clay/50">
                    {tr("Gratis")}
                  </span>
                )}
              </div>
              <h3 className="font-display text-2xl font-semibold">{tr(f.title)}</h3>
              <p className="mt-2 text-pretty text-sm text-muted-foreground">{tr(f.text)}</p>
            </div>
          ))}
        </div>
      </section>

      <BudgetCalculator />
      <ChecklistDemo />
      <TimelineDemo />
      <SeatingDemo />

      {/* Excel */}
      <section className="border-t border-line bg-clay-soft/40">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 md:grid-cols-[260px_1fr]">
          {/* Caja de regalo: lazo cruzado sobre la tarjeta */}
          <div className="relative mx-auto aspect-square w-56 md:w-full" aria-hidden>
            <div className="absolute inset-0 rotate-[-4deg] rounded-[2rem] bg-panel shadow-[0_20px_50px_-20px_rgba(120,60,70,0.35)] ring-1 ring-clay/30" />
            <div className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 rotate-[-4deg] bg-clay/80" />
            <div className="absolute inset-x-0 top-1/2 h-7 -translate-y-1/2 rotate-[-4deg] bg-clay/80" />
            <div className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-background text-4xl ring-4 ring-clay">
              🎁
            </div>
            <span className="absolute -right-2 top-4 rotate-[8deg] rounded-full bg-clay-ink px-3 py-1 font-mono text-2xs uppercase tracking-[0.18em] text-background">
              {tr("Regalo")}
            </span>
          </div>
          <div className="text-center md:text-left">
          <div className="mb-4 font-mono text-2xs uppercase tracking-[0.25em] text-clay-ink">
            {tr("Un regalo por confiar en nosotros")}
          </div>
          <h2 className="text-balance font-display text-4xl tracking-tight md:text-5xl">
            {tr("Y de regalo, la plantilla en Excel.")}
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-muted-foreground">
            {tr("Al comprar el plan os regalamos nuestro planificador completo en hoja de cálculo: presupuesto, proveedores, fincas, invitados, mesas, menú, checklist y horario del día. Es vuestro para siempre, para usarlo en Excel, Numbers o Google Sheets cuando os apetezca.")}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2 font-mono text-2xs uppercase tracking-[0.18em] text-muted-foreground md:justify-start">
            {["Excel", "Numbers", "Google Sheets"].map((t) => (
              <span key={t} className="rounded-full bg-panel px-4 py-2 ring-1 ring-line">
                {t}
              </span>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* Price */}
      <section id="precio" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <div className="overflow-hidden rounded-3xl bg-foreground text-background">
          <div className="grid lg:grid-cols-[1fr_1.1fr]">
            <div className="p-10 lg:p-14">
              <div className="mb-6 font-mono text-2xs uppercase tracking-[0.25em] text-background/50">
                {tr("(c) El precio")}
              </div>
              <div className="flex items-end gap-2">
                <span className="font-display text-[6rem] font-semibold leading-none">{pricing.price}</span>
                <span className="mb-3 font-display text-4xl">€</span>
              </div>
              {pricing.offer && (
                <div className="mt-3 inline-flex rounded-full bg-clay px-3 py-1 font-mono text-2xs uppercase tracking-[0.18em] text-foreground">
                  {tr("Oferta {label} · después {price} €", { label: OFFER.label, price: BASE_PRICE })}
                </div>
              )}
              <div className="mt-2 text-sm text-background/70">
                {tr("Un solo pago. Sin suscripciones ni cuotas.")}
              </div>
              <Link
                to="/auth"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3.5 font-medium text-foreground transition-colors hover:bg-background hover:text-foreground"
              >
                {tr("Crear mi plan ahora")}
              </Link>
              <div className="mt-4 text-sm font-medium text-background/85">
                {tr("Pruébala gratis · paga solo si te convence")}
              </div>
              <Link
                to="/regalar"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-background/30 px-5 py-2.5 text-sm text-background hover:border-clay hover:text-clay"
              >
                🎁 {tr("¿Es para otra persona? Regala el plan")}
              </Link>
            </div>
            <div className="border-t border-background/15 p-10 lg:border-l lg:border-t-0 lg:p-14">
              <div className="mb-5 font-mono text-2xs uppercase tracking-[0.2em] text-background/50">
                {tr("Todo lo incluido")}
              </div>
              <ul className="space-y-3 text-sm">
                {included.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-clay">—</span>
                    {tr(item)}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-dashed border-clay/60 px-4 py-3 text-sm">
                <span className="text-2xl" aria-hidden>🎁</span>
                <span>
                  <span className="block font-mono text-2xs uppercase tracking-[0.2em] text-clay">{tr("Y de regalo")}</span>
                  {tr("La plantilla en Excel con todo el planificador")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Faq />

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row">
          <span className="font-brand text-4xl leading-none">{BRAND_NAME}</span>
          <span className="font-mono text-2xs uppercase tracking-[0.2em] text-muted-foreground">
            {withPrice(tr("Un plan, una boda, 37€"), pricing)}
          </span>
          <Link to="/regalar" className="text-sm underline decoration-clay underline-offset-4 hover:text-clay-ink">
            🎁 {tr("Regalar el plan")}
          </Link>
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-8">
          <LegalLinks />
        </div>
      </footer>
    </div>
  );
}
