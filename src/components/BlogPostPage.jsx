import { ArrowLeft } from "lucide-react";
import { BlogPostCategory, BlogPostMetadata } from "./BlogPostInfo";
import ArticleEngagement from "./ArticleEngagement";
import useBlogPost from "../hooks/useBlogPost";

function PostContent({ content }) {
  return (
    <div className="mt-6 space-y-4 text-[15px] leading-8 text-hero-muted sm:text-base">
      {content.split(/\r?\n/).map((line, index) => {
        const heading = line.match(/^#{1,6}\s+(.+)$/);

        if (heading) {
          return (
            <h2
              key={`${index}-${line}`}
              className="pt-3 text-xl font-semibold text-hero-foreground"
            >
              {heading[1]}
            </h2>
          );
        }

        if (!line.trim()) {
          return null;
        }

        return <p key={`${index}-${line}`}>{line}</p>;
      })}
    </div>
  );
}

function PageMessage({ children, isAlert = false }) {
  const Tag = isAlert ? "div" : "p";

  return (
    <Tag
      role={isAlert ? "alert" : "status"}
      className="rounded-2xl border border-hero-border bg-hero-panel p-8 text-center text-hero-muted"
    >
      {children}
    </Tag>
  );
}

export default function BlogPostPage({ postId }) {
  const { error, isLoading, isNotFound, post, retry } = useBlogPost(postId);

  if (isLoading) {
    return <PageMessage>กำลังโหลดบทความ...</PageMessage>;
  }

  if (isNotFound) {
    return <NotFoundPage />;
  }

  if (error) {
    return (
      <PageMessage isAlert>
        <p>{error}</p>
        <button
          type="button"
          onClick={retry}
          className="mt-4 rounded-lg bg-hero-red px-4 py-2 font-semibold text-white transition-colors hover:bg-hero-red/85"
        >
          ลองอีกครั้ง
        </button>
      </PageMessage>
    );
  }

  return (
    <article className="overflow-hidden rounded-[20px] border border-hero-border bg-hero-panel shadow-[0_16px_50px_rgba(0,0,0,0.28)]">
      <img className="max-h-[480px] w-full object-cover" src={post.image} alt={post.title} />
      <div className="p-6 sm:p-10">
        <a
          href="/#latest-articles-heading"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-hero-blue transition-colors hover:text-hero-gold"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          กลับไปหน้าบทความ
        </a>
        <div className="mb-4">
          <BlogPostCategory category={post.category} />
        </div>
        <h1 className="text-3xl font-bold leading-tight text-hero-foreground sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 border-l-2 border-hero-blue pl-4 text-base font-medium leading-7 text-hero-foreground">
          {post.description}
        </p>
        <div className="mt-5">
          <BlogPostMetadata post={post} />
        </div>
        <PostContent content={post.content} />
        <ArticleEngagement post={post} />
      </div>
    </article>
  );
}

export function NotFoundPage() {
  return (
    <section className="rounded-[20px] border border-hero-border bg-hero-panel p-8 text-center shadow-[0_16px_50px_rgba(0,0,0,0.28)] sm:p-12">
      <h1 className="text-3xl font-bold text-hero-foreground">ไม่พบบทความ</h1>
      <p className="mt-3 text-hero-muted">
        บทความที่คุณกำลังค้นหาอาจถูกลบหรือไม่มีอยู่
      </p>
      <a
        href="/"
        className="mt-6 inline-flex rounded-lg bg-hero-red px-5 py-3 font-semibold text-white transition-colors hover:bg-hero-red/85"
      >
        กลับหน้าหลัก
      </a>
    </section>
  );
}
