import { Orbit } from "lucide-react";
import { SignInButton, SignUpButton } from "@clerk/nextjs";

export const SignInWelcome = () => (
  <main className="relative grid min-h-dvh place-items-center overflow-hidden bg-[#261230] px-6 text-center">
    {/* ariinungu,radialglow) */}
    <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#AF8DDC]/20 blur-[120px]" />

    <section className="relative z-10 flex max-w-2xl flex-col items-center">
      {/* Icon Badge */}
      <div className="mb-6 flex size-14 items-center justify-center rounded-2xl border border-[#AF8DDC]/25 bg-[#AF8DDC]/10 shadow-[0_0_30px_rgba(175,141,220,0.25)] backdrop-blur-sm">
        <Orbit className="size-7 shrink-0 text-[#AF8DDC]" strokeWidth={1.8} />
      </div>

      {/* title */}
      <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Welcome to <span className="bg-gradient-to-r from-[#AF8DDC] via-[#C9B0EC] to-[#E9D5FF] bg-clip-text text-transparent">AI Assistant</span>
      </h1>

      {/* description */}
      <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-300/90 sm:text-lg">Sign in to chat with your AI assistant and create images.</p>

      {/* buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <SignInButton>
          <button className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:border-white/25 hover:bg-white/10 active:scale-[0.98]">Sign In</button>
        </SignInButton>
      </div>
    </section>
  </main>
);
