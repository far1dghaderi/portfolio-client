import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Custom sizes from tailwind.config.js; without these, twMerge reads them as text colours and drops them.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display-hero",
        "display-hero-mobile",
        "headline-lg",
        "headline-lg-mobile",
        "headline-md",
        "body-lg",
        "body-md",
        "body-sm",
        "mono-metric",
        "mono-code",
        "mono-label",
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
