import { streamChat } from "@/app/_components/chat/actions";
import { ChatTransport, UIMessage } from "ai";

export const chatTransport: ChatTransport<UIMessage> ={
    sendMessages: streamChat,
    reconnectToStream: async ()=>null,


}