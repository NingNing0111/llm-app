import { Conversations, type ConversationsProps } from "@ant-design/x";
import { type MenuProps } from "antd";
import { useMemo } from "react";
import { getTimeLabel } from "@/utils/date";
import {
  AiFillFileImage,
  AiFillSignature,
  AiOutlineDelete,
  AiOutlineEdit,
  AiOutlineHome,
  AiOutlineShareAlt,
} from "react-icons/ai";
import { RiMoreLine } from "react-icons/ri";
import { Separator } from "@/components/ui/separator";

const groupPriority: Record<string, number> = {
  今日: 1,
  本周: 2,
  本月: 3,
};

export function NavMain({
  items,
}: {
  items: {
    title: string;
    id: string;
    // YY-MM-dd HH:mm:ss
    createTime: string;
  }[];
}) {
  const groupedConversationMenu = useMemo(() => {
    const fix = (t: string) => {
      const [yy, rest] = t.split("-");
      return `20${yy}-${rest}`; // 20xx 年
    };

    return [...items]
      .sort((a, b) => {
        const groupA = getTimeLabel(a.createTime);
        const groupB = getTimeLabel(b.createTime);

        const priorityA = groupPriority[groupA] ?? 999;
        const priorityB = groupPriority[groupB] ?? 999;

        // 1. 先按 group 排序
        if (priorityA !== priorityB) {
          return priorityA - priorityB;
        }

        // 2. 同 group 内按时间倒序
        return (
          new Date(fix(b.createTime)).getTime() -
          new Date(fix(a.createTime)).getTime()
        );
      })
      .map((item) => ({
        key: item.id,
        label: item.title,
        group: getTimeLabel(item.createTime),
      }));
  }, [items]);

  const menuItems: MenuProps["items"] = [
    {
      label: "重命名",
      key: "Rename",
      icon: <AiOutlineEdit />,
    },
    {
      label: "分享",
      key: "Share",
      icon: <AiOutlineShareAlt />,
    },
    {
      type: "divider",
    },
    {
      label: "删除",
      key: "deleteChat",
      icon: <AiOutlineDelete />,
      danger: true,
    },
  ];
  const menuConfig: ConversationsProps["menu"] = (conversation) => ({
    trigger:
      conversation.key === "write" || conversation.key === "createImage" ? (
        <></>
      ) : (
        <RiMoreLine />
      ),
    items:
      conversation.key === "write" || conversation.key === "createImage"
        ? []
        : menuItems,
    onClick: (itemInfo) => {
      console.log(`Click ${conversation.key}-${itemInfo.key}`);
      itemInfo.domEvent.stopPropagation();
    },
  });

  return (
    <>
      {groupedConversationMenu.length === 0 ? (
        <div>暂无对话记录</div>
      ) : (
        <div className="flex h-full flex-col">
          {/* 功能部分 需要固定 */}
          <div className="flex gap-2 p-2 items-center cursor-pointer rounded-lg hover:bg-gray-100 active:scale-95 transition">
            <AiFillSignature className="text-2xl" />
            <span>帮我写作</span>
          </div>

          <div className="flex gap-2 p-2 items-center cursor-pointer rounded-lg hover:bg-gray-100 active:scale-95 transition">
            <AiFillFileImage className="text-2xl" />
            <span>帮我画画</span>
          </div>

          <div className="flex gap-2 p-2 items-center cursor-pointer rounded-lg hover:bg-gray-100 active:scale-95 transition">
            <AiOutlineHome className="text-2xl" />
            <span>插件市场</span>
          </div>

          <Separator />
          {/* 会话部分 会话内容在这区域滚动 */}
          <div className="overflow-y-auto flex-1">
            <Conversations
              items={groupedConversationMenu}
              menu={menuConfig}
              groupable
            />
          </div>
        </div>
      )}
    </>
  );
}
