import { useSyncExternalStore } from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import { buttonVariants } from "@/components/ui/button";
import { useI18n } from "@/i18n";

/**
 * Sustituto de window.confirm con el estilo de la marca.
 *   if (!(await confirmar(tr("¿Borrar {name}?", { name })))) return;
 * Devuelve true si se acepta y false si se cancela (Escape, tocar fuera o "Cancelar").
 * Necesita <ConfirmHost /> montado una vez (está en __root.tsx).
 */
type Pending = { message: string; action: "Borrar" | "Continuar"; resolve: (ok: boolean) => void };

let pending: Pending | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function confirmar(message: string, action: Pending["action"] = "Borrar"): Promise<boolean> {
  pending?.resolve(false);
  return new Promise((resolve) => {
    pending = { message, action, resolve };
    emit();
  });
}

function answer(ok: boolean) {
  const p = pending;
  pending = null;
  emit();
  p?.resolve(ok);
}

export function ConfirmHost() {
  const { t: tr } = useI18n();
  const current = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => pending,
    () => null,
  );

  return (
    <AlertDialogPrimitive.Root
      open={current !== null}
      onOpenChange={(open) => {
        if (!open) answer(false);
      }}
    >
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-foreground/30" />
        <AlertDialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[60] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-background p-6 shadow-2xl"
        >
          <AlertDialogPrimitive.Title className="font-display text-xl leading-snug">
            {current?.message}
          </AlertDialogPrimitive.Title>
          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <AlertDialogPrimitive.Cancel className={buttonVariants({ variant: "outline" })}>
              {tr("Cancelar")}
            </AlertDialogPrimitive.Cancel>
            <AlertDialogPrimitive.Action
              className={buttonVariants({
                variant: current?.action === "Borrar" ? "destructive" : "default",
              })}
              onClick={(e) => {
                e.preventDefault();
                answer(true);
              }}
            >
              {tr(current?.action ?? "Borrar")}
            </AlertDialogPrimitive.Action>
          </div>
        </AlertDialogPrimitive.Content>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  );
}
