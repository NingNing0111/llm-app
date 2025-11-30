import { SidebarInset } from "@/components/ui/sidebar";
import { Header } from "./components/Header";
import { AppSidebar } from "./components/AppSidebar";

import SessionChat from "./components/SessionChat";
import { Page } from "@/components/page";
import { AiOutlineMenu, AiOutlineMore } from "react-icons/ai";
import Welcome from "./components/Welcome";
import { RiChatNewLine, RiMenuFill, RiMoreLine } from "react-icons/ri";
import Sender from "./components/Sender";
import useSidebar from "@/store/useSidebar";

export type ChatMessage = {
  key: string;
  role: "user" | "assistant";
  content: string;
};
export interface SessionChatProps {
  messages: ChatMessage[];
}

const messages: ChatMessage[] = [
  {
    key: "1",
    role: "user",
    content: "hi",
  },
  {
    key: "2",
    role: "assistant",
    content: "Hello! How can I help for you?",
  },
  {
    key: "3",
    role: "user",
    content: "hi",
  },
  {
    key: "4",
    role: "assistant",
    content: "Hello! How can I help for you?",
  },
  {
    key: "5",
    role: "user",
    content: "hi",
  },
  {
    key: "6",
    role: "assistant",
    content: "Hello! How can I help for you?",
  },
  {
    key: "7",
    role: "user",
    content: "hi",
  },
  {
    key: "8",
    role: "assistant",
    content: "Hello! How can I help for you?",
  },
  {
    key: "9",
    role: "user",
    content: "hi",
  },
  {
    key: "10",
    role: "assistant",
    content: "Hello! How can I help for you?",
  },
];

export default function HomePage() {
  const sidebarStore = useSidebar();
  const handleOpenSidebar = () => {
    sidebarStore.open();
  };
  return (
    <Page
      title="新对话"
      description="内容由AI生成，请仔细甄别"
      right={<RiChatNewLine size={18} />}
    >
      {/* 页面核心内容部分 但高度是填充的 无法让Welcome居中 Sender 置底 */}
      <div className="flex flex-col h-full justify-between">
        <Welcome />
        {/* <SessionChat messages={messages} /> */}
      </div>
    </Page>
  );
}
