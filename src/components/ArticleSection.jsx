import { Dialog } from "@base-ui/react/dialog";
import { Search, X } from "lucide-react";
import { useState } from "react";
import BlogCard from "./BlogCard";
import { BlogPostCategory, BlogPostMetadata } from "./BlogPostInfo";
import {
  DesktopCategoryFilter,
  MobileCategoryFilter,
} from "./CategoryFilter";
import useBlogPosts from "../hooks/useBlogPosts";

function SearchField({ value, onChange }) {
  return (
    <label className="relative block w-full md:max-w-[280px]">
      <span className="sr-only">ค้นหารีวิว</span>
      <input
        className="h-11 w-full rounded-lg border border-hero-border bg-[#0b1321] py-2 pl-4 pr-10 text-sm text-hero-foreground outline-none placeholder:text-hero-muted focus:border-hero-red focus:ring-2 focus:ring-hero-red/30"
        type="search"
        placeholder="ค้นหารีวิวหนัง"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-hero-blue"
      />
    </label>
  );
}

function ArticleResults({ isLoading, error, posts, onReadMore, onRetry }) {
  const messageClassName =
    "col-span-full rounded-xl border border-hero-border bg-hero-panel-raised p-8 text-center text-hero-muted";

  if (isLoading) {
    return (
      <p role="status" className={messageClassName}>
        กำลังโหลดบทความ...
      </p>
    );
  }

  if (error) {
    return (
      <div role="alert" className={messageClassName}>
        <p>{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-lg bg-hero-red px-4 py-2 font-semibold text-white transition-colors hover:bg-hero-red/85"
        >
          ลองอีกครั้ง
        </button>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <p role="status" className={messageClassName}>
        ไม่พบบทความที่ตรงกับคำค้นหาหรือหมวดหมู่ที่เลือก
      </p>
    );
  }

  return posts.map((post) => (
    <BlogCard key={post.id} post={post} onReadMore={onReadMore} />
  ));
}

function ArticlePagination({
  currentPage,
  totalPages,
  isLoading,
  error,
  onPageChange,
}) {
  if (isLoading || error || totalPages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label="เปลี่ยนหน้าบทความ"
      className="mt-6 flex items-center justify-center gap-4"
    >
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange((page) => page - 1)}
        className="rounded-lg border border-hero-border px-4 py-2 text-sm text-hero-foreground transition-colors hover:border-hero-blue disabled:cursor-not-allowed disabled:opacity-50"
      >
        ก่อนหน้า
      </button>
      <span className="text-sm text-hero-muted">
        หน้า {currentPage} จาก {totalPages}
      </span>
      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange((page) => page + 1)}
        className="rounded-lg border border-hero-border px-4 py-2 text-sm text-hero-foreground transition-colors hover:border-hero-blue disabled:cursor-not-allowed disabled:opacity-50"
      >
        ถัดไป
      </button>
    </nav>
  );
}

export default function ArticleSection() {
  const [selectedPost, setSelectedPost] = useState(null);
  const {
    categories,
    currentPage,
    error,
    isLoading,
    posts,
    retry,
    searchPosts,
    searchQuery,
    selectCategory,
    selectedCategory,
    setCurrentPage,
    totalPages,
    totalPosts,
  } = useBlogPosts();

  return (
    <section
      aria-labelledby="latest-articles-heading"
      className="mt-12 rounded-[20px] border border-hero-border bg-hero-panel p-6 shadow-[0_16px_50px_rgba(0,0,0,0.28)] sm:p-10"
    >
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.22em] text-hero-gold">
            เตรียมพร้อมก่อนดู Avengers: Doomsday
          </p>
          <h2
            id="latest-articles-heading"
            className="text-2xl font-bold text-hero-foreground"
          >
            หนังซูเปอร์ฮีโร่ที่แนะนำ
          </h2>
        </div>
        <span className="hidden text-sm text-hero-muted sm:block">
          {totalPosts} เรื่อง
        </span>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-hero-border/70 bg-hero-panel-raised p-4 md:flex-row md:items-center md:justify-between">
        <DesktopCategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={selectCategory}
        />

        <div className="hidden w-full md:flex md:justify-end">
          <SearchField value={searchQuery} onChange={searchPosts} />
        </div>

        <div className="flex flex-col gap-4 md:hidden">
          <SearchField value={searchQuery} onChange={searchPosts} />
          <MobileCategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={selectCategory}
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        <ArticleResults
          isLoading={isLoading}
          error={error}
          posts={posts}
          onReadMore={setSelectedPost}
          onRetry={retry}
        />
      </div>

      <ArticlePagination
        currentPage={currentPage}
        totalPages={totalPages}
        isLoading={isLoading}
        error={error}
        onPageChange={setCurrentPage}
      />

      <Dialog.Root
        open={Boolean(selectedPost)}
        onOpenChange={(open) => {
          if (!open) setSelectedPost(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm" />
          <Dialog.Viewport className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4">
            <Dialog.Popup className="relative my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-hero-border bg-hero-panel shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
              {selectedPost && (
                <>
                  <img
                    className="max-h-72 w-full object-cover"
                    src={selectedPost.image}
                    alt={selectedPost.title}
                  />
                  <div className="p-6 sm:p-8">
                    <div className="mb-4 flex items-start justify-between gap-4">
                      <BlogPostCategory category={selectedPost.category} />
                      <Dialog.Close
                        aria-label="ปิดรายละเอียดรีวิว"
                        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-hero-muted transition-colors hover:bg-hero-blue/15 hover:text-hero-foreground focus-visible:outline-2 focus-visible:outline-hero-blue"
                      >
                        <X aria-hidden="true" className="size-5" />
                      </Dialog.Close>
                    </div>

                    <Dialog.Title className="text-2xl font-bold leading-tight text-hero-foreground sm:text-3xl">
                      {selectedPost.title}
                    </Dialog.Title>
                    <Dialog.Description className="mt-4 border-l-2 border-hero-blue pl-4 text-base font-medium leading-7 text-hero-foreground">
                      {selectedPost.description}
                    </Dialog.Description>
                    <p className="mt-5 text-[15px] leading-7 text-hero-muted sm:text-base">
                      {selectedPost.content}
                    </p>

                    <div className="mt-6">
                      <BlogPostMetadata post={selectedPost} showLikes />
                    </div>
                  </div>
                </>
              )}
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
