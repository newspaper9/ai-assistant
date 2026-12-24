"use client";

import type { PropsWithChildren } from "react";
import { Image as ImageIcon, Loader2 } from "lucide-react";
import { useWorkspaceContext } from "@/app/_components/workspace/WorkspaceProvider";
import { Download } from "lucide-react";

export const ImagePageContent = ({ children }: PropsWithChildren) => {
  const { image, pending } = useWorkspaceContext();
  const hasImage = Boolean(image?.url) && !pending;

  const handleDownload = () => {
    if (!image?.url) return;
    const link = document.createElement("a");
    link.href = image.url;
    link.download = "generated-image.png";
    link.rel = "noopener noreferrer";
    link.click();
  };

  return (
    <main className="flex flex-1 flex-col overflow-y-auto bg-[#110225] px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <section className="space-y-5">
          <div>
            <p className="text-sm font-medium text-[#9F83C4]">Image studio</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">Bring an idea to life.</h1>
            <p className="mt-3 max-w-xl leading-7 text-[#998EA8]">Draft a description of a scene, subject, or style.</p>
          </div>
          {children}
        </section>

        <section className="mx-auto w-full max-w-3xl space-y-4">
          <h2 className="text-lg font-semibold text-zinc-100">Current image</h2>
          <h3 className="font-medium text-[#A1A1AA] size-3"></h3>

          <div className={hasImage ? "overflow-hidden rounded-3xl border border-white/10" : "grid min-h-80 place-items-center overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:min-h-[28rem]"}>
            <div className="p-4">
              {pending ? (
                <div className="flex flex-col items-center gap-3 text-center">
                  <Loader2 className="h-7 w-7 animate-spin text-[#C4AAE6]" />
                  <p className="text-sm text-[#998EA8]">Creating your image…</p>
                </div>
              ) : image?.url ? (
                <img src={image.url} alt={image.prompt || "Generated image"} className="max-h-[512px] w-full  overflow-hidden rounded-2xl object-cover" />
              ) : (
                <div className="max-w-sm space-y-3  rounded-2xl text-center">
                  <div className="mx-auto grid size-12 place-items-center rounded-2xl border border-[#C4AAE6]/40 bg-[#C4AAE6]/10">
                    <ImageIcon className="text-[#C4AAE6]" size={22} />
                  </div>
                  <p className="font-medium text-zinc-200">No image available</p>
                  <p className="text-sm leading-6 text-zinc-500">Image generation is currently unavailable.</p>
                </div>
              )}
            </div>
            {image?.url && (
              <div className="flex p-5 items-center justify-between gap-3">
                <p className="text-sm text-[#998EA8] font-normal ">{image.prompt || "A quiet mountain lake at sunrise, minimal watercolor."}</p>
                <button type="button" onClick={handleDownload} className="flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-sm text-[#C4AAE6] transition-colors hover:bg-white/15">
                  <span className="flex items-center gap-2 whitespace-nowrap rounded-3">
                    <Download size={18} />
                    Download
                  </span>
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};
