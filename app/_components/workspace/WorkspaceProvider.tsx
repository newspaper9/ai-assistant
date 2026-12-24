// "use client";
// import { createContext, useContext, PropsWithChildren, useState } from "react";
// import { generateAssistantImage } from "./chat/actions";
// import { usePathname } from "next/navigation";

// const WorkspaceContext = createContext<WorkSpace | null>(null);

// export const useWorkspaceContext = () => {
//   const context = useContext(WorkspaceContext);

//   if (!context) {
//     throw new Error("error");
//   }
//   return context;
// };

// export const WorkspaceProvider = ({ children }: PropsWithChildren) => {
//   const isImagePage = usePathname() === "/generate-image";
//   const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
//   const [image, setImage] = useState<GenerateImage | null>(null);

//   const send = async (prompt: string) => {
//     if (isImagePage) {
//       setIsGeneratingImage(true);
//       const generatedImage = await generateAssistantImage(prompt);
//       setIsGeneratingImage(false);
//       setImage(generatedImage);
//     } else {
//       console.log("you are in chat");
//     }
//   };
//   return (
//     <WorkspaceContext.Provider
//       value={{
//         error: "",
//         image,
//         pending: isGeneratingImage,
//         send,
//       }}
//     >
//       {children}
//     </WorkspaceContext.Provider>
//   );
// };
"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, PropsWithChildren, useState } from "react";
import { generateAssistantImage } from "../chat/actions";
import { useChat } from "@ai-sdk/react";
import { chatTransport } from "@/lib/server-chat-transport";
import { getChatTurns } from "@/lib/chat-messages";
// import { Workspace } from "@/index";

const WorkspaceContext = createContext<Workspace | null>(null);

export const useWorkspaceContext = () => {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error("useWorkspaceContext must be used within the WorkspaceProvider.");
  }
  return context;
};

export const WorkspaceProvider = ({ children }: PropsWithChildren) => {
  const [image, setImage] = useState<GeneratedImage | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const isImagePage = usePathname() === "/generate-image";

  const { messages, sendMessage, status } = useChat({ transport: chatTransport });

  const isChatBusy = status === "submitted" || status === "streaming";
  const pending = isImagePage ? isGeneratingImage : isChatBusy;
  const turns = getChatTurns(messages);

  const send = async (rawPrompt: string): Promise<boolean> => {
    const prompt = rawPrompt.trim();
    if (!prompt) return false;

    try {
      if (isImagePage) {
        setIsGeneratingImage(true);
        const generatedImage = await generateAssistantImage(prompt);
        setImage(generatedImage);
      } else {
        await sendMessage({ text: prompt });
      }

      return true;
    } catch {
      return false;
    } finally {
      if (isImagePage) {
        setIsGeneratingImage(false);
      }
    }
  };

  const workspace: Workspace = {
    turns,
    pending,
    image,
    send,
  };

  return <WorkspaceContext.Provider value={workspace}>{children}</WorkspaceContext.Provider>;
};
