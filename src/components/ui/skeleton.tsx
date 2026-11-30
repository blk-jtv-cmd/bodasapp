import { cn } from "@/lib/utils";

/** Bloque de carga con el tono rosa suave de la marca. */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-2xl bg-clay-soft", className)} {...props} />;
}

/** Lista de tarjetas de carga para las secciones del panel. */
function CardListSkeleton({ count = 3, label }: { count?: number; label: string }) {
  return (
    <div className="space-y-4" role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} className="h-32" />
      ))}
    </div>
  );
}

/** Página pública cargando: título, subtítulo y una tarjeta. */
function PageSkeleton({ label }: { label: string }) {
  return (
    <div className="mx-auto max-w-md space-y-4 py-16" role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      <Skeleton className="mx-auto h-9 w-2/3" />
      <Skeleton className="mx-auto h-4 w-1/2" />
      <Skeleton className="h-48" />
    </div>
  );
}

export { Skeleton, CardListSkeleton, PageSkeleton };
