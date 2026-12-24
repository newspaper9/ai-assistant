// import { StringToBoolean } from "class-variance-authority/types";

type GeneratedImage={
    url: string;
    prompt: string;
};
type Workspace={
    turns: ChatTurn[];
    pending: boolean;
    error: string;
    image: GenerateImage | null;
    send: (prompt:string)=>Promise<void>;
};
type ChatTurn={
    id: string;
    prompt: string;
    answer: string;
}