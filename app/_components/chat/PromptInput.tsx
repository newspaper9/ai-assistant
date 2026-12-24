// "use client";

// import { Textarea } from "@/components/ui/textarea";
// import { useState, type FormEvent, type KeyboardEvent } from "react";
// import { Image as ImageIcon, Loader2, MessageSquare } from "lucide-react";
// import { useWorkspaceContext } from "../workspace/WorkspaceProvider";

// type PromptInputProps = {
//   mode: "chat" | "image";
// };

// export const PromptInput = ({ mode, pending, compact=false, send }: PromptInputProps) => {
//   const { send, pending } = useWorkspaceContext();
//   const [prompt, setPrompt] = useState("");
//   const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;

//   const isEmpty = prompt.trim().length === 0;
//   const isDisabled = isEmpty || Boolean(pending);

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     const trimmed = prompt.trim();
//     if (!trimmed || pending) return;

//     await send(trimmed);
//     setPrompt("");
//   };

//   const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
//     if (event.key !== "Enter" || event.shiftKey) return;
//     if (event.nativeEvent.isComposing) return;

//     event.preventDefault();
//     if (isDisabled) return;

//     event.currentTarget.form?.requestSubmit();
//   };

//   return (
//     <form onSubmit={handleSubmit} className="mx-auto w-full max-w-3xl">
//       <div className="rounded-3xl border border-[#2A2D35] bg-[#261838] p-3 shadow-2xl shadow-black/20 transition-colors focus-within:border-[#9482AD] sm:p-4">
//         <label className="sr-only" htmlFor={`${mode}-draft`}>
//           {mode === "image" ? "Image description" : "Message draft"}
//         </label>
//         <Textarea id={`${mode}-draft`} disabled={Boolean(pending)} className="min-h-20 max-h-48 resize-none border-0 bg-transparent px-2 py-2 text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0 disabled:opacity-60" placeholder={mode === "image" ? "Describe an image…" : "Ask anything…"} value={prompt} maxLength={8000} onChange={(event) => setPrompt(event.target.value)} onKeyDown={handleKeyDown} />
//         <div className="flex items-center justify-between gap-3 pt-2">
//           <div className="flex items-center gap-2 px-1 text-xs text-[#9CA3AF]">
//             <ModeIcon className="shrink-0 text-[#AF8DDC]" size={16} />
//             <span className="text-[#998EA8]">{pending ? (mode === "image" ? "Generating image…" : "Sending message…") : `${mode === "image" ? "Image generation" : "Chat"}  · Enter to send, Shift + Enter for a new line`}</span>
//           </div>
//           <button type="submit" disabled={isDisabled} aria-busy={Boolean(pending)} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${pending ? "cursor-wait bg-white/10 text-[#C4AAE6]" : isEmpty ? "cursor-not-allowed bg-white/5 text-zinc-500" : "cursor-pointer bg-white/10 text-[#C4AAE6] hover:bg-white/15"}`}>
//             {pending && <Loader2 className="h-4 w-4 animate-spin" />}
//             <span className="font-sans">{pending ? "Sending" : "Submit"}</span>
//           </button>
//         </div>
//       </div>
//     </form>
//   );
// };

"use client";

import { Textarea } from "@/components/ui/textarea";
import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Image as ImageIcon, Loader2, MessageSquare } from "lucide-react";
import { useWorkspaceContext } from "../workspace/WorkspaceProvider";

type PromptInputProps = {
  mode: "chat" | "image";
  pending?: boolean;
  compact?: boolean;
  send?: (prompt: string) => void | Promise<void>;
};

export const PromptInput = ({ mode, pending: pendingProp, compact = false, send: sendProp }: PromptInputProps) => {
  const workspace = useWorkspaceContext();
  const send = typeof sendProp === "function" ? sendProp : workspace.send;
  const pending = typeof pendingProp === "boolean" ? pendingProp : workspace.pending;

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [prompt, setPrompt] = useState("");
  const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;

  const isEmpty = prompt.trim().length === 0;
  const isDisabled = isEmpty || Boolean(pending);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed || pending || typeof send !== "function") return;

    await send(trimmed);
    setPrompt("");
  };

  const handleKeyUp = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey) return;
    event.preventDefault();
    if (!pending && prompt.trim()) {
      event.currentTarget.form?.requestSubmit();
    }
  };

  return (
    <div className={`mx-auto w-full max-w-3xl shrink-0 ${compact ? "px-0 pb-0" : "px-5 pb-4 sm:px-8"}`}>
      <form onSubmit={submit} className="rounded-3xl border border-[#2A2D35] bg-[#261838] p-3 shadow-2xl shadow-black/20 transition-colors focus-within:border-[#9482AD] sm:p-4">
        <label className="sr-only" htmlFor={`${mode}-draft`}>
          {mode === "image" ? "Image description" : "Message draft"}
        </label>
        <Textarea ref={textareaRef} id={`${mode}-draft`} disabled={Boolean(pending)} className="min-h-20 max-h-48 resize-none border-0 bg-transparent px-2 py-2 text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0 disabled:opacity-60" placeholder={mode === "image" ? "Describe the image you want to create…" : "Ask anything…"} value={prompt} maxLength={8000} onChange={(event) => setPrompt(event.target.value)} onKeyUp={handleKeyUp} />
        <div className="flex items-center justify-between gap-3 px-1 pt-2">
          <div className="flex min-w-0 items-center gap-2 text-xs text-[#9CA3AF]">
            <ModeIcon className="shrink-0 text-[#AF8DDC]" size={16} />
            <span className="truncate text-[#998EA8]">{pending ? (mode === "image" ? "Generating image…" : "Sending message…") : mode === "image" ? "Image generation" : "AI Assistant"}</span>
          </div>
          <button type="submit" disabled={isDisabled} aria-busy={Boolean(pending)} className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${pending ? "cursor-wait bg-white/10 text-[#C4AAE6]" : isEmpty ? "cursor-not-allowed bg-white/5 text-zinc-500" : "cursor-pointer bg-white/10 text-[#C4AAE6] hover:bg-white/15"}`}>
            {pending && <Loader2 className="h-4 w-4 animate-spin" />}
            <span className="font-sans">{pending ? "Sending" : "Submit"}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
  