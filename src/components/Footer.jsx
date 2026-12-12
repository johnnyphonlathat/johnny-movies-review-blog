import { Mail, User, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-6 flex flex-col items-center justify-between gap-4 rounded-[15px] border border-[#393531] bg-[#191817] px-6 py-5 text-[#a59e95] sm:flex-row sm:px-10">
      <div className="flex items-center gap-5">
        <span className="text-[#f5f1eb]">Get in touch</span>
        <a className="text-[#d58a45] transition-colors hover:text-[#f5f1eb]" href="https://linkedin.com" aria-label="LinkedIn"><Mail size={18} /></a>
        <a className="text-[#d58a45] transition-colors hover:text-[#f5f1eb]" href="https://github.com" aria-label="GitHub"><User size={18} /></a>
        <a className="text-[#d58a45] transition-colors hover:text-[#f5f1eb]" href="https://google.com" aria-label="Google"><Globe size={18} /></a>
      </div>
      <a href="#" className="text-[#f5f1eb] no-underline transition-colors hover:text-[#d58a45]">Home page</a>
    </footer>
  );
}