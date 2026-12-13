import { ChevronDown } from "lucide-react";

function DesktopCategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <div
      className="hidden items-center gap-1 overflow-x-auto md:flex"
      role="group"
      aria-label="Filter reviews by category"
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
                ? "bg-[#d58a45] font-medium text-[#17120d]"
                : "text-[#c6c0b7] hover:bg-[#35312d] hover:text-[#f5f1eb]"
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
    <label className="flex flex-col gap-2 text-sm text-[#c6c0b7]">
      <span>Category</span>
      <span className="relative">
        <select
          className="h-11 w-full appearance-none rounded-lg border border-[#45413d] bg-[#121110] px-4 pr-10 text-[#f5f1eb] outline-none focus:border-[#d58a45] focus:ring-2 focus:ring-[#d58a45]/30"
          value={selectedCategory}
          onChange={(event) => onSelectCategory(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#928d85]"
        />
      </span>
    </label>
  );
}

export { DesktopCategoryFilter, MobileCategoryFilter };
