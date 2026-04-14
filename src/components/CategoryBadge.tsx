const categoryColors: Record<string, string> = {
  Technology: "bg-[hsl(var(--category-tech)/0.1)] text-[hsl(var(--category-tech))]",
  Lifestyle: "bg-[hsl(var(--category-lifestyle)/0.1)] text-[hsl(var(--category-lifestyle))]",
  Travel: "bg-[hsl(var(--category-travel)/0.1)] text-[hsl(var(--category-travel))]",
  Food: "bg-[hsl(var(--category-food)/0.1)] text-[hsl(var(--category-food))]",
};

const CategoryBadge = ({ category }: { category: string }) => {
  const colorClass = categoryColors[category] || "bg-[hsl(var(--category-default)/0.1)] text-[hsl(var(--category-default))]";
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
      {category}
    </span>
  );
};

export default CategoryBadge;
