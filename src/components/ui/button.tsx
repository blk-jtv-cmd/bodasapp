import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full text-center font-medium cursor-pointer transition-colors disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Botón principal de la marca: rosa pastel que se intensifica al pasar el ratón
        default: "bg-clay text-foreground hover:bg-clay-ink hover:text-primary-foreground",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        // Botón secundario: fondo crema y borde fino que se vuelve rosa al pasar el ratón
        outline: "bg-panel text-foreground ring-1 ring-line hover:ring-clay-ink",
        secondary: "bg-clay-soft text-foreground hover:bg-clay",
        ghost: "text-muted-foreground hover:bg-clay-soft hover:text-foreground",
        link: "rounded-none text-clay-ink underline-offset-4 hover:underline",
      },
      size: {
        sm: "min-h-9 px-4 py-1.5 text-xs",
        default: "min-h-10 px-5 py-2 text-sm",
        lg: "min-h-12 px-6 py-3 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
