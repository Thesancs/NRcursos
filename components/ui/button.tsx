import * as React from "react"
import { cn } from "@/lib/utils"

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'outline' | 'ghost' | 'link' | 'secondary'; size?: 'default' | 'sm' | 'lg' | 'icon' }>(
    ({ className, variant = 'default', size = 'default', ...props }, ref) => {
        return (
            <button
                className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-none text-xs uppercase tracking-widest font-bold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95 group relative overflow-hidden",
                    {
                        "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(255,193,7,0.1)] hover:shadow-[0_0_30px_rgba(255,193,7,0.25)]": variant === 'default',
                        "bg-secondary text-secondary-foreground hover:bg-secondary/80": variant === 'secondary',
                        "border-2 border-primary/40 bg-transparent hover:bg-primary/10 hover:border-primary text-primary": variant === 'outline',
                        "hover:bg-primary/10 hover:text-primary": variant === 'ghost',
                        "text-primary underline-offset-4 hover:underline": variant === 'link',
                        "h-12 px-8 py-2": size === 'default',
                        "h-9 px-4": size === 'sm',
                        "h-14 px-10 text-base": size === 'lg',
                        "h-10 w-10": size === 'icon',
                    },
                    className
                )}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"
export { Button }
