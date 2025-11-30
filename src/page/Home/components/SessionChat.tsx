import type { BubbleItemType } from "@ant-design/x";
import { Actions, Bubble } from "@ant-design/x";
import { useRef, useState } from "react";

import { Flex, Spin, type GetProp, type GetRef } from "antd";
import Sender from "./Sender";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AvatarImage } from "@radix-ui/react-avatar";

export type ChatMessage = {
  key: string;
  role: "user" | "assistant";
  content: string;
};
export interface SessionChatProps {
  messages: ChatMessage[];
}

const roles = (
  setMessage: React.Dispatch<React.SetStateAction<BubbleItemType[]>>
): GetProp<typeof Bubble.List, "role"> => ({
  assistant: {
    placement: "start",
    typing: (_, { status }) =>
      status === "updating"
        ? { effect: "typing", step: 5, interval: 20 }
        : false,
    footer: (content, { key, extraInfo }) => (
      <Actions
        className="w-full "
        items={[
          {
            key: "copy",
            label: "copy",
            actionRender: () => {
              return <Actions.Copy text={content} />;
            },
          },
          {
            key: "feedback",
            actionRender: () => (
              <Actions.Feedback
                value={extraInfo?.feedback || "default"}
                styles={{
                  liked: {
                    color: "#f759ab",
                  },
                }}
                onChange={(val) => {
                  setMessage((messages) =>
                    messages.map((message) => {
                      if (message.key === key) {
                        message.extraInfo = { feedback: val };
                      }
                      return message;
                    })
                  );
                }}
                key="feedback"
              />
            ),
          },
        ]}
      />
    ),
    loadingRender: () => (
      <Flex align="center" gap="small">
        <Spin size="small" />
        Custom loading...
      </Flex>
    ),
    avatar: (
      <Avatar className="rounded-lg ">
        <AvatarImage
          src="https://pgthinker.me/wp-content/uploads/2024/10/WeChatd0bbda5c8493abf38997bc0c6618ddda.jpg"
          alt=""
        />
        <AvatarFallback className="rounded-lg">CN</AvatarFallback>
      </Avatar>
    ),
  },
  user: {
    placement: "end",
  },
});

const SessionChat = ({ messages }: SessionChatProps) => {
  const listRef = useRef<GetRef<typeof Bubble.List>>(null);
  const [message, setMessage] = useState<BubbleItemType[]>(
    messages.map((item) => {
      return {
        content: item.content,
        key: item.key,
        role: item.role,
      };
    })
  );
  return (
    <>
      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto">
        <Bubble.List ref={listRef} role={roles(setMessage)} items={message} />
      </div>
      {/* 底部输入框 */}
      <Sender />
    </>
  );
};

export default SessionChat;
