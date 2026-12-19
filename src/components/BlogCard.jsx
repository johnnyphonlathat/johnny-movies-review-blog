import { ArrowRight } from "lucide-react";
import { BlogPostCategory, BlogPostMetadata } from "./BlogPostInfo";

export default function BlogCard({ post, onReadMore }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-hero-border bg-[#0c1524] transition duration-300 hover:-translate-y-1 hover:border-hero-red/70 hover:shadow-[0_12px_36px_rgba(230,70,80,0.12)]">
      <img className="aspect-[16/9] w-full object-cover" src={post.image} alt={post.title} />

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3">
          <BlogPostCategory category={post.category} />
        </div>
        <h3 className="mb-2 text-xl font-semibold leading-snug text-hero-foreground transition-colors group-hover:text-hero-gold">
          {post.title}
        </h3>
        <p className="mb-5 flex-1 text-[15px] leading-7 text-hero-muted">
          {post.description}
        </p>

        <BlogPostMetadata post={post} />

        <button
          type="button"
          onClick={() => onReadMore(post)}
          className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-semibold text-hero-blue transition-colors hover:text-hero-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-hero-blue"
        >
          อ่านรายละเอียด
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </article>
  );
}
