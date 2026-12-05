export function difficultyClass(difficulty?: string) {
  switch ((difficulty ?? "").toLowerCase()) {
    case "easy":
    case "fácil":
      return "border-green-500/30 bg-green-500/10 text-green-300";
    case "medium":
    case "intermedio":
      return "border-yellow-500/30 bg-yellow-500/10 text-yellow-300";
    case "hard":
    case "difícil":
      return "border-red-500/30 bg-red-500/10 text-red-300";
    default:
      return "border-gray-500/30 bg-gray-500/10 text-gray-300";
  }
}

export function platformClass(platform?: string) {
  const value = (platform ?? "").toLowerCase();
  if (value.includes("hack the box"))
    return "border-[#9fef00]/30 bg-[#9fef00]/10 text-[#9fef00]";
  if (value.includes("tryhackme"))
    return "border-red-500/30 bg-red-500/10 text-red-300";
  return "border-gray-500/30 bg-gray-500/10 text-gray-300";
}
