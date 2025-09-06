import {
  ShoppingCart,
  Utensils,
  Car,
  Home,
  Heart,
  Film,
  Briefcase,
  GraduationCap,
  Plane,
  Receipt,
  Gift,
  LucideIcon,
  HelpCircle,
} from "lucide-react";

export const getIconForCategory = (category: string): LucideIcon => {
  if (!category) return HelpCircle;
  const lowerCaseCategory = category.toLowerCase();

  const categoryMap: { [key: string]: LucideIcon } = {
    food: Utensils,
    restaurant: Utensils,
    groceries: Utensils,
    shopping: ShoppingCart,
    transport: Car,
    transportation: Car,
    gas: Car,
    housing: Home,
    rent: Home,
    health: Heart,
    medical: Heart,
    entertainment: Film,
    movie: Film,
    work: Briefcase,
    business: Briefcase,
    education: GraduationCap,
    travel: Plane,
    bill: Receipt,
    bills: Receipt,
    utilities: Receipt,
    gift: Gift,
  };

  for (const key in categoryMap) {
    if (lowerCaseCategory.includes(key)) {
      return categoryMap[key];
    }
  }

  return HelpCircle; // Default icon
};
