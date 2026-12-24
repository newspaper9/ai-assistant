"use client";

import { ChatPagecontent, PromptInput, Welcome } from "./_components";
import { useWorkspaceContext } from "./_components/workspace/WorkspaceProvider";

const Page = () => {
  const workspace = useWorkspaceContext();
  const { turns } = workspace;

  if (turns.length === 0) {
    return (
      <main className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-[#110225]">
        <Welcome>
          <PromptInput mode="chat" />
        </Welcome>
      </main>
    );
  } else {
    return (
      <main className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-[#110225]">
        <ChatPagecontent workspace={workspace}>
          <PromptInput mode="chat" />
        </ChatPagecontent>
      </main>
    );
  }
};

export default Page;

//  import { PromptInput, Welcome } from "./_components";

// const Page = () => (

// <main className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-[#110225]">

// <Welcome>

// <PromptInput mode="chat" />

// </Welcome>

// </main>

// );

// export default Page;
