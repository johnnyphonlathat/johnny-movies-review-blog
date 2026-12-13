import { Search } from "lucide-react";
import { useState } from "react";
import BlogCard from "./BlogCard";
import {
  DesktopCategoryFilter,
  MobileCategoryFilter,
} from "./CategoryFilter";
import blogPosts from "../data/blogPosts";

const categories = [
  "All reviews",
  ...new Set(blogPosts.map((post) => post.category)),
];

function SearchField() {
  return (
    <label className="relative block w-full md:max-w-[280px]">
      <span className="sr-only">Search reviews</span>
      <input
        className="h-11 w-full rounded-lg border border-[#45413d] bg-[#121110] py-2 pl-4 pr-10 text-sm text-[#f5f1eb] outline-none placeholder:text-[#928d85] focus:border-[#d58a45] focus:ring-2 focus:ring-[#d58a45]/30"
        type="search"
        placeholder="Search reviews"
      />
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#928d85]"
      />
    </label>
  );
}

export default function ArticleSection() {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const filteredPosts =
    selectedCategory === categories[0]
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <section
      aria-labelledby="latest-articles-heading"
      className="mt-12 rounded-[20px] border border-[#393531] bg-[#191817] p-6 sm:p-10"
    >
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#d58a45]">
            The latest from the cinema
          </p>
          <h2
            id="latest-articles-heading"
            className="text-2xl font-bold text-[#f5f1eb]"
          >
            Latest reviews
          </h2>
        </div>
        <span className="hidden text-sm text-[#928d85] sm:block">
          {filteredPosts.length} reviews
        </span>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl bg-[#242220] p-4 md:flex-row md:items-center md:justify-between">
        <DesktopCategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <div className="hidden w-full md:flex md:justify-end">
          <SearchField />
        </div>

        <div className="flex flex-col gap-4 md:hidden">
          <SearchField />
          <MobileCategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {filteredPosts.map((post) => (
          <BlogCard
            key={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            date={post.date}
          />
        ))}
      </div>
    </section>
  );
}
