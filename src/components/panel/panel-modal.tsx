import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";

/**
 * Ventana emergente del panel: hoja desde abajo en móvil, centrada en escritorio.
 * Se cierra con Escape o tocando fuera, mantiene el foco dentro mientras está
 * abierta y lo devuelve al botón que la abrió al cerrarse.
 * El hijo (un <div> o <form>) es la propia tarjeta de la ventana.
 */
export function PanelModal({
  onClose,
  children,
}: {
  onClose: () => void;
  children: React.ReactElement;
}) {
  return (
    <DialogPrimitive.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-foreground/30" />
        <div className="pointer-events-none fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
          <DialogPrimitive.Content asChild aria-describedby={undefined}>
            {children}
          </DialogPrimitive.Content>
        </div>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

/** Título de la ventana; lo anuncian los lectores de pantalla al abrirla. */
export const PanelModalTitle = DialogPrimitive.Title;
