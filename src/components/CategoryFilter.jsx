function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="group"
      aria-label="กรองรีวิวตามหมวดหมู่"
    >
      {categories.map((category) => {
        const isSelected = selectedCategory === category;

        return (
          <button
            key={category}
            type="button"
            aria-pressed={isSelected}
            disabled={isSelected}
            onClick={() => onSelectCategory(category)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-blue disabled:cursor-default ${
              isSelected
                ? "border-hero-red bg-hero-red font-semibold text-white shadow-[0_0_18px_rgba(230,70,80,0.24)]"
                : "border-hero-border/70 bg-hero-panel/60 text-hero-muted hover:border-hero-blue/50 hover:bg-hero-blue/10 hover:text-hero-foreground"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export { CategoryFilter };
