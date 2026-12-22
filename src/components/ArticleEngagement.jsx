import { Dialog } from "@base-ui/react/dialog";
import { Check, Copy, Heart, Share2, X } from "lucide-react";
import { useState } from "react";

const actionClassName =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-hero-border px-4 text-sm font-semibold text-hero-foreground transition-colors hover:border-hero-blue hover:bg-hero-blue/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-blue";

export default function ArticleEngagement({ post }) {
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");

  async function copyArticleLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyStatus("คัดลอกลิงก์บทความแล้ว");
    } catch {
      setCopyStatus("คัดลอกลิงก์ไม่สำเร็จ กรุณาคัดลอก URL จากแถบที่อยู่");
    }
  }

  async function shareArticle() {
    if (!navigator.share) {
      await copyArticleLink();
      return;
    }

    try {
      await navigator.share({
        title: post.title,
        text: post.description,
        url: window.location.href,
      });
    } catch (error) {
      if (error.name !== "AbortError") {
        setCopyStatus("แชร์บทความไม่สำเร็จ");
      }
    }
  }

  return (
    <section
      aria-label="การมีส่วนร่วมกับบทความ"
      className="mt-8 rounded-2xl border border-hero-border bg-hero-panel-raised p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setLoginDialogOpen(true)}
          className={`${actionClassName} text-hero-red`}
          aria-label={`ถูกใจบทความ มี ${post.likes} ถูกใจ`}
        >
          <Heart aria-hidden="true" className="size-4" />
          {post.likes}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={copyArticleLink} className={actionClassName}>
            {copyStatus === "คัดลอกลิงก์บทความแล้ว" ? (
              <Check aria-hidden="true" className="size-4" />
            ) : (
              <Copy aria-hidden="true" className="size-4" />
            )}
            คัดลอกลิงก์
          </button>
          <button type="button" onClick={shareArticle} className={actionClassName}>
            <Share2 aria-hidden="true" className="size-4" />
            แชร์
          </button>
        </div>
      </div>

      {copyStatus && (
        <p role="status" className="mt-3 text-sm text-hero-muted">
          {copyStatus}
        </p>
      )}

      <form
        className="mt-7"
        onSubmit={(event) => {
          event.preventDefault();
          setLoginDialogOpen(true);
        }}
      >
        <label
          htmlFor="article-comment"
          className="mb-3 block text-lg font-semibold text-hero-foreground"
        >
          แสดงความคิดเห็น
        </label>
        <textarea
          id="article-comment"
          className="min-h-24 w-full resize-y rounded-xl border border-hero-border bg-[#0b1321] p-4 text-sm text-hero-foreground outline-none placeholder:text-hero-muted focus:border-hero-blue focus:ring-2 focus:ring-hero-blue/30"
          placeholder="คุณคิดอย่างไรกับบทความนี้?"
        />
        <div className="mt-3 flex justify-end">
          <button
            type="submit"
            className="min-h-10 rounded-full bg-hero-red px-6 text-sm font-semibold text-white transition-colors hover:bg-hero-red/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-red"
          >
            ส่งความคิดเห็น
          </button>
        </div>
      </form>

      <Dialog.Root open={loginDialogOpen} onOpenChange={setLoginDialogOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm" />
          <Dialog.Viewport className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4">
            <Dialog.Popup className="relative w-full max-w-md rounded-2xl border border-hero-border bg-hero-panel p-6 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
              <Dialog.Close
                aria-label="ปิดข้อความแจ้งเตือน"
                className="absolute right-4 top-4 inline-flex size-9 items-center justify-center rounded-full text-hero-muted transition-colors hover:bg-hero-blue/15 hover:text-hero-foreground focus-visible:outline-2 focus-visible:outline-hero-blue"
              >
                <X aria-hidden="true" className="size-5" />
              </Dialog.Close>
              <Dialog.Title className="pr-10 text-xl font-bold text-hero-foreground">
                กรุณาเข้าสู่ระบบ
              </Dialog.Title>
              <Dialog.Description className="mt-3 leading-7 text-hero-muted">
                คุณต้องเข้าสู่ระบบก่อนจึงจะกดถูกใจหรือแสดงความคิดเห็นได้
              </Dialog.Description>
              <Dialog.Close className="mt-5 min-h-10 rounded-lg bg-hero-blue px-5 text-sm font-semibold text-[#07111f] transition-colors hover:bg-hero-blue/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-blue">
                เข้าใจแล้ว
              </Dialog.Close>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
