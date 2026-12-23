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
import { generateAssistantImage } from "./chat/actions";

export const WorkspaceProvider = ({ children }: PropsWithChildren) => {
  const [image, setImage] = useState<GenerateImage | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const isImagePage = usePathname() === "/generate-image";

  const send = async (prompt: string) => {
    if (isImagePage) {
      setIsGeneratingImage(true);
      const generatedImage = await generateAssistantImage(prompt);
      setIsGeneratingImage(false);
      setImage(generatedImage);
    } else {
      console.log("you are in chat");
    }
  };
  return (
    <WorkspaceContext.Provider
      value={{
        error: "",
        image,
        pending: isGeneratingImage,
        send,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspaceContext = () => {
  const context = useContext(WorkspaceContext);

  if (!context) {
    throw new Error("error");
  }
  return context;
};

const WorkspaceContext = createContext<WorkSpace | null>(null);
