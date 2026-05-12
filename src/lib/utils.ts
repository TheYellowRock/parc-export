import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function stripRoundedClasses(className: string): string {
  return className
    .split(/\s+/)
    .filter((token) => token.length > 0 && !/\brounded/.test(token))
    .join(" ");
}

export function cn(...inputs: ClassValue[]) {
  return stripRoundedClasses(twMerge(clsx(inputs)));
}
