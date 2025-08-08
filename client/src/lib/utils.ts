import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { dummyCategories } from "./constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function generateRandomColor() {
  let color = '#';
  const letters = '0123456789ABCDEF'

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)]
  }

  return color;
}

export function getColor(cat: typeof dummyCategories[number]) {
  const colors = {
    Work: 'bg-yellow-700',
    Urgent: 'bg-red-600',
    Learning: 'bg-indigo-600',
    Personal: 'bg-teal-600'
  }

  return colors[cat] ?? 'bg-gray-300';
}
