
export default function HeroSection() {
  return (
    <section id="about" className="mt-12 flex flex-col items-center gap-10 rounded-[20px] border border-hero-border bg-hero-panel p-6 shadow-[0_16px_50px_rgba(0,0,0,0.28)] sm:p-10 lg:flex-row">
      <div className="flex-1">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-hero-blue">
          A little more than a rating
        </p>
        <h1 className="text-4xl font-bold leading-tight text-[#f5f1eb] sm:text-[45px]">
          Stories worth
          <span className="text-hero-red"> staying for.</span>
        </h1>

        <p className="my-5 max-w-xl leading-[1.8] text-hero-muted">
          บันทึกรีวิวหนัง มุมมองหลังดูจบ และเรื่องราวเบื้องหลังที่ทำให้แต่ละเรื่องน่าจดจำ
        </p>

        <a
          className="inline-flex rounded-[10px] bg-hero-red px-[25px] py-[14px] font-semibold text-white no-underline transition-colors hover:bg-hero-red/85"
          href="#latest-articles-heading"
        >
          Explore reviews →
        </a>
      </div>

      <div className="w-full flex-1">
        <img
          className="h-[350px] w-full rounded-[15px] object-cover"
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1400&q=85"
          alt="Rows of seats in a cinema"
        />
      </div>
    </section>
  )
}

