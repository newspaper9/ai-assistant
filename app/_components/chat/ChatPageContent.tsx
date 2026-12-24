// import { Workspace } from "@/index";
import { Welcome } from "./Welcome";
import { Thread } from "./thread";
import type { PropsWithChildren } from "react";

export const ChatPagecontent = ({ children, workspace }: PropsWithChildren<{ workspace: Workspace }>) => {
  const { turns, pending } = workspace;

  if (turns.length || pending) {
    return (
      <main className=" relative isolate flex min-h-0 min-w-0 flex-1 flex-col bg-[#110225]">
        <div className="min-h-0 flex-1 overflow-y-auto">
          <Thread turns={turns} pending={pending} />
        </div>
        {children}
      </main>
    );
  }

  return (
    <main className=" relative isolate flex min-h-0 min-w-0  flex-1 flex-col bg-[#110225]">
      <div className="min-h-0 flex-1 overflow-y-auto">
        <Welcome>{children}</Welcome>
      </div>
    </main>
  );
};
