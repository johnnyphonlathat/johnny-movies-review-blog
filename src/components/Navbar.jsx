export default function NavBar() {
  return (
    <nav className="flex flex-col gap-5 rounded-[15px] border border-[#393531] bg-[#191817] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">
      <div>
        <h1 className="text-[28px] font-bold tracking-tight text-[#d58a45]">Reel Notes</h1>
        <p className="text-[#928d85]">Thoughtful film reviews, one frame at a time</p>
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <a className="text-[#f5f1eb] no-underline transition-colors hover:text-[#d58a45]" href="#">Home</a>
        <a className="text-[#f5f1eb] no-underline transition-colors hover:text-[#d58a45]" href="#latest-articles-heading">Reviews</a>
        <a className="text-[#f5f1eb] no-underline transition-colors hover:text-[#d58a45]" href="#about">About</a>
      </div>
    </nav>
  )
}