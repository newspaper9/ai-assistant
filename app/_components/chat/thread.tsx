// "use client";
// import { useEffect, useRef } from "react";
// import { LoaderCircle, Orbit } from "lucide-react";

// type ThreadProps={

//     turns: ChatTurn[];
//     pending : boolean;
// };

// export const Thread=({ turns,pending}: Threadprops)=>{
//      const tail = useRef<HTMLDivElement>(null);

//      useEffect(()=>{
//         tail.current?.scrollIntoView({block:"end"});

//      }, [turns.length, turns.at[-1]?.answer.length, pending]);

//      return (

//      )
// }

"use client";

import { useEffect, useRef } from "react";
import { LoaderCircle, Orbit } from "lucide-react";

type ThreadProps = {
  turns: { id: string; prompt: string; answer: string }[];
  pending: boolean;
};

export const Thread = ({ turns, pending }: ThreadProps) => {
  const tail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    tail.current?.scrollIntoView({ block: "end" });
  }, [turns.length, turns.at(-1)?.answer.length, pending]);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-10 px-5 py-8 sm:px-8 sm:py-10">
      {turns.map((turn, index) => (
        <article className="space-y-6" key={turn.id}>
          <div className="flex justify-end">
            <p className="max-w-[90%] rounded-3xl rounded-br-md bg-[#6b4685] px-5 py-3.5 leading-7 break-words whitespace-pre-wrap">{turn.prompt}</p>
          </div>

          <div className="flex gap-3 sm:gap-4">
            <div className="grid size-9 shrink-0 place-items-center rounded-xl border border-teal-300/20 bg-teal-300/10">
              <Orbit className="size-5 text-[#AF8DDC]" strokeWidth={2} />
            </div>

            <div className="min-w-0 flex-1 pt-1">
              <p className="mb-2 text-sm font-medium text-zinc-300">AI Assistant</p>
              <div className="flex items-center gap-2 leading-7 break-words whitespace-pre-wrap text-zinc-200">
                <span>{turn.answer}</span>
                {pending && index === turns.length - 1 && <LoaderCircle className="shrink-0 text-zinc-400 motion-safe:animate-spin" size={16} aria-label="Generating response" />}
              </div>
            </div>
          </div>
        </article>
      ))}

      <div ref={tail} />
    </div>
  );
};
