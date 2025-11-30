import { useIsMobile } from "@/hooks/use-mobile";
import useSidebar from "@/store/useSidebar";
import { MenuIcon } from "lucide-react";
import type { FC } from "react";

export type PageProps = {
  children?: React.ReactNode;
  title: string | React.ReactNode;
  description?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
};

export const Page: FC<PageProps> = ({
  children,
  title,
  left,
  description,
  right,
}) => {
  const { open } = useSidebar();
  const isMobile = useIsMobile();

  return (
    // 保证整个页面至少与视口等高
    <div className="flex flex-col min-h-screen h-full">
      {/* Header */}
      <div className="w-full h-12  flex items-center justify-between border-b px-3">
        {isMobile && (
          <div className="w-12 flex items-center justify-start">
            {left ?? <MenuIcon onClick={open} />}
          </div>
        )}

        <div className="flex flex-col items-center text-center flex-1">
          <span className="text-lg font-bold overflow-hidden whitespace-nowrap text-ellipsis">
            {title}
          </span>
          {description && (
            <span className="text-xs text-gray-500 truncate">
              {description}
            </span>
          )}
        </div>

        <div className="w-12 flex items-center justify-end">
          {right ?? <div className="w-full h-full" />}
        </div>
      </div>

      {/* 内容区域：填满剩余高度并可滚动 */}
      <div className="flex-1 overflow-auto  ">{children}</div>
    </div>
  );
};
