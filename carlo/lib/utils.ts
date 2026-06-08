import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatName(firstName:string, lastName: string){
  const formattedFirst = (firstName[0].toUpperCase() + firstName.slice(1))

  const formattedLast = (lastName[0].toUpperCase() + lastName.slice(1))

  const formattedName = `${formattedFirst} ${formattedLast}`

  return formattedName;
}
