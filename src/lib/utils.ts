import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind classes safely and cleanly.
 * Supports conditional class additions via `clsx`, while resolving 
 * Tailwind class conflicts (e.g., "p-4 p-2" -> "p-2") using `tailwind-merge`.
 * @param inputs - Class values to be merged (string, array, object, etc.)
 * @returns A conflict-free, cleaned-up class string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}