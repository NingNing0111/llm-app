import { useCallback } from "react";
import useSidebar from "@/store/useSidebar";
import { ChevronFirst, ChevronLast, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import NavUser from "./NavUser";
import NavMain from "./NavMain";

const Sidebar = () => {
  const { isOpen, close, toggle } = useSidebar();

  const handleClose = useCallback(() => {
    close();
  }, [close]);

  return (
    <>
      {/* 移动端遮罩层 */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 sm:hidden"
          onClick={handleClose}
        />
      )}

      <aside
        className={cn(
          "h-full shrink-0",
          "transition-all duration-300 ease-in-out",
          "bg-white border-r shadow-sm",
          "fixed sm:relative z-50",
          "flex flex-col",
          {
            // 展开状态
            "w-64 translate-x-0": isOpen,
            // 折叠状态：移动端完全隐藏，桌面端显示小图标
            "-translate-x-full sm:translate-x-0 sm:w-16": !isOpen,
          }
        )}
      >
        {/* 头部 - 修复高度问题 */}
        <div
          className={cn(
            "border-b transition-all duration-300 flex items-center",
            {
              "justify-between p-4 h-16": isOpen,
              "justify-center p-2 h-12": !isOpen, // 折叠时按钮居中
            }
          )}
        >
          {/* 品牌标识区域 */}
          <div
            className={cn(
              "flex items-center gap-3 transition-all duration-300 ",
              {
                "opacity-100 w-auto": isOpen,
                "opacity-0 w-0 overflow-hidden": !isOpen,
              }
            )}
          >
            <div className="bg-blue-500 text-white flex aspect-square size-8 items-center justify-center rounded-lg shrink-0">
              <MessageSquare className="size-5" />
            </div>
            <div className="grid text-left min-w-0">
              <span className="truncate font-semibold text-sm">Chat X</span>
              <span className="truncate text-xs text-gray-500">免费版</span>
            </div>
          </div>

          {/* 切换按钮 */}
          <button
            onClick={toggle}
            className={cn(
              "rounded-lg transition-all shrink-0",
              "hover:bg-gray-100 active:bg-gray-200",
              "text-gray-600 hover:text-gray-900",
              "flex items-center justify-center",
              {
                "p-1.5 size-8 ": isOpen,
                "p-1 size-8 ": !isOpen, // 折叠时更小的按钮
              }
            )}
            aria-label={isOpen ? "收起侧边栏" : "展开侧边栏"}
          >
            {isOpen ? (
              <ChevronFirst className="size-4" />
            ) : (
              <ChevronLast className="size-4" />
            )}
          </button>
        </div>

        {/* 导航菜单 */}
        <div className="flex-1 min-h-0 flex flex-col">
          <NavMain />
        </div>

        {/* 底部用户信息*/}
        <NavUser />
      </aside>

      {/* 移动端菜单按钮 - 当侧边栏隐藏时显示 */}
      {/* {!isOpen && (
        <button
          onClick={toggle}
          className="fixed sm:hidden bottom-4 left-4 z-40 p-3 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition-colors"
          aria-label="打开菜单"
        >
          <MessageSquare className="size-5" />
        </button>
      )} */}
    </>
  );
};

export default Sidebar;
