import { cn } from "@/lib/utils";
import useSidebar from "@/store/useSidebar";
import { getTimeLabel } from "@/utils/date";
import { Conversations, type ConversationsProps } from "@ant-design/x";
import { Divider } from "@mantine/core";
import { Navigate, useNavigate } from "@tanstack/react-router";
import type { MenuProps } from "antd";
import { MessageSquare, PenLine, Plug2Icon } from "lucide-react";
import { useCallback, useMemo } from "react";
import {
  AiOutlineDelete,
  AiOutlineEdit,
  AiOutlineShareAlt,
} from "react-icons/ai";
import { RiMoreLine } from "react-icons/ri";

const menuItems = [
  { icon: MessageSquare, label: "开启对话", path: "/" },
  { icon: PenLine, label: "帮我画画", path: "/draw" },
  { icon: Plug2Icon, label: "插件市场", path: "/plugins" },
];
const conversationMenuItems: MenuProps["items"] = [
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
const items = [
  {
    id: "1",
    title: "打招呼",
    createTime: "2025-11-14 12:33:22",
  },
  {
    id: "2",
    title: "打招呼2",
    createTime: "2025-11-14 12:31:22",
  },
  {
    id: "3",
    title: "打招呼3",
    createTime: "2025-11-10 12:33:22",
  },
  {
    id: "4",
    title: "打招呼4",
    createTime: "2025-11-01 12:33:22",
  },
  {
    id: "5",
    title: "打招呼5",
    createTime: "2025-11-07 12:33:22",
  },
  {
    id: "6",
    title:
      "打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6打招呼6",
    createTime: "2025-11-07 12:33:22",
  },
  {
    id: "7",
    title: "打招呼7",
    createTime: "2025-11-01 12:33:22",
  },
  {
    id: "8",
    title: "打招呼8",
    createTime: "2025-11-21 12:33:22",
  },
  {
    id: "9",
    title: "打招呼9",
    createTime: "2025-11-23 12:33:22",
  },
  {
    id: "10",
    title: "打招呼10",
    createTime: "2025-09-23 12:33:22",
  },
  {
    id: "11",
    title: "打招呼11",
    createTime: "2025-11-23 12:33:22",
  },
  {
    id: "12",
    title: "打招呼12",
    createTime: "2025-09-23 12:33:22",
  },
  {
    id: "13",
    title: "打招呼13",
    createTime: "2025-11-23 12:33:22",
  },
  {
    id: "14",
    title: "打招呼14",
    createTime: "2025-09-23 12:33:22",
  },
  {
    id: "15",
    title: "打招呼15",
    createTime: "2025-11-23 12:33:22",
  },
  {
    id: "16",
    title: "打招呼16",
    createTime: "2025-09-23 12:33:22",
  },
  {
    id: "17",
    title: "打招呼17",
    createTime: "2025-11-23 12:33:22",
  },
  {
    id: "18",
    title: "打招呼18",
    createTime: "2025-09-23 12:33:22",
  },
  {
    id: "19",
    title: "打招呼19",
    createTime: "2025-11-23 12:33:22",
  },
  {
    id: "20",
    title: "打招呼20",
    createTime: "2025-09-23 12:33:22",
  },
];
const groupPriority: Record<string, number> = {
  今日: 1,
  本周: 2,
  本月: 3,
};
const NavMain = () => {
  const { isOpen, close } = useSidebar();
  const navigate = useNavigate();
  const handleNavigation = (path: string) => {
    if (window.innerWidth < 640) {
      close();
    }
    navigate({ to: path });
  };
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
        : conversationMenuItems,
    onClick: (itemInfo) => {
      console.log(`Click ${conversation.key}-${itemInfo.key}`);
      itemInfo.domEvent.stopPropagation();
    },
  });
  return (
    <nav className="flex flex-col h-full px-3 py-1 space-y-1">
      {menuItems.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.path}
            onClick={() => handleNavigation(item.path)}
            className={cn(
              "w-full flex items-center gap-3 rounded-lg",
              "transition-all duration-200 relative",
              "text-gray-700 hover:text-gray-900",
              "hover:bg-gray-100 active:bg-gray-200",
              "group",
              {
                "px-3 py-2 justify-start": isOpen,
                "p-2 justify-center": !isOpen, // 折叠时更小的内边距
              }
            )}
          >
            <Icon
              className={cn("shrink-0 transition-all", {
                "size-5": isOpen,
                "size-4": !isOpen, // 折叠时更小的图标
              })}
            />
            <span
              className={cn(
                "text-sm font-medium transition-all duration-300",
                "whitespace-nowrap",
                {
                  "opacity-100": isOpen,
                  "opacity-0 absolute": !isOpen,
                }
              )}
            >
              {item.label}
            </span>
            {/* 折叠状态下的工具提示 - 只在桌面端显示 */}
            {!isOpen && (
              <div className="hidden sm:block absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap">
                {item.label}
              </div>
            )}
          </button>
        );
      })}

      {isOpen && (
        <>
          <Divider />

          <div className="flex-1 min-h-0 overflow-y-auto hide-scrollbar">
            <Conversations
              items={groupedConversationMenu}
              menu={menuConfig}
              groupable
            />
          </div>
        </>
      )}
    </nav>
  );
};

export default NavMain;
