import { Heart } from "lucide-react";

function formatPostDate(date) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
}

function BlogPostCategory({ category }) {
  return (
    <span className="w-fit rounded-full border border-hero-red/30 bg-hero-red/15 px-3 py-1 text-xs font-semibold text-hero-red">
      {category}
    </span>
  );
}

function BlogPostMetadata({ post, showLikes = false }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hero-border pt-4 text-sm text-hero-muted">
      <div>
        <span className="font-medium text-hero-foreground">{post.author}</span>
        <span className="mx-2 text-hero-border" aria-hidden="true">
          |
        </span>
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      </div>
      {showLikes && (
        <span className="inline-flex items-center gap-2">
          <Heart aria-hidden="true" className="size-4 text-hero-red" />
          {post.likes}
        </span>
      )}
    </div>
  );
}

export { BlogPostCategory, BlogPostMetadata };
