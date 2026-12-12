export default function BlogCard({
  image,
  category,
  title,
  description,
  author,
  date,
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#393531] bg-[#201e1c] transition-transform hover:-translate-y-1">
      <img className="aspect-[16/9] w-full object-cover" src={image} alt={title} />

      <div className="flex flex-1 flex-col p-5">
        <span className="mb-3 w-fit rounded-full bg-[#d58a45]/15 px-3 py-1 text-xs font-medium text-[#e6a462]">
          {category}
        </span>
        <h3 className="mb-2 text-lg font-semibold leading-snug text-[#f5f1eb]">
          {title}
        </h3>
        <p className="mb-5 flex-1 text-sm leading-6 text-[#b8b1a8]">
          {description}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#393531] pt-4 text-xs text-[#a59e95]">
          <span>{author}</span>
          <time>{date}</time>
        </div>
      </div>
    </article>
  );
}
