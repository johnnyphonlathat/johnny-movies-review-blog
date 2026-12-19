import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

function DesktopCategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <div
      className="hidden items-center gap-1 overflow-x-auto md:flex"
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
            className={`shrink-0 rounded-lg px-4 py-2 text-sm transition-colors disabled:cursor-default ${
              isSelected
                ? "bg-hero-red font-semibold text-white shadow-[0_0_18px_rgba(230,70,80,0.24)]"
                : "text-hero-muted hover:bg-hero-blue/15 hover:text-hero-foreground"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

function MobileCategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <label className="flex flex-col gap-2 text-sm text-hero-muted">
      <span>หมวดหมู่</span>
      <Select
        value={selectedCategory}
        onValueChange={onSelectCategory}
        items={categories.map((category) => ({
          value: category,
          label: category,
        }))}
      >
        <SelectTrigger aria-label="กรองรีวิวตามหมวดหมู่">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {categories.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </label>
  );
}

export { DesktopCategoryFilter, MobileCategoryFilter };
