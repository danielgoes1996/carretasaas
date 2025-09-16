import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-normal ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90 focus-visible:ring-primary",
        primary:
          "bg-brand-primary text-white shadow-md hover:bg-green-700 hover:shadow-lg transform hover:scale-105 focus-visible:ring-green-500",
        secondary:
          "bg-brand-secondary text-white shadow-md hover:bg-blue-700 hover:shadow-lg transform hover:scale-105 focus-visible:ring-blue-500",
        destructive:
          "bg-red-600 text-white shadow-sm hover:bg-red-700 focus-visible:ring-red-500",
        outline:
          "border border-gray-300 bg-white shadow-sm hover:bg-gray-50 text-gray-700 focus-visible:ring-gray-500",
        ghost:
          "text-gray-600 hover:text-gray-900 hover:bg-gray-50 focus-visible:ring-gray-500",
        link:
          "text-green-600 underline-offset-4 hover:underline focus-visible:ring-green-500",
      },
      size: {
        default: "h-9 px-4 py-2 text-sm rounded-lg",
        sm: "h-8 px-3 py-1.5 text-xs rounded-md",
        lg: "h-12 px-8 py-4 text-lg rounded-xl",
        xl: "h-14 px-10 py-5 text-xl rounded-2xl",
        icon: "h-9 w-9 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
