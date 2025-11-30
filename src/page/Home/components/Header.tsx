import { AiOutlineBars, AiOutlineClose } from "react-icons/ai";
import { RiChatNewLine } from "react-icons/ri";

import { useSidebar } from "@/components/ui/sidebar"

export function Header() {
  const { toggleSidebar, openMobile } = useSidebar()

  return (
    <header className="bg-background  pt-8  h-18 justify-between items-center sticky top-0 z-50 flex px-2 text-2xl font-bold border-b ">
              {openMobile ? (
          <AiOutlineClose onClick={toggleSidebar} className="cursor-pointer" />
        ) : (
          <AiOutlineBars onClick={toggleSidebar} className="cursor-pointer" />
        )}
        <div className="flex flex-col justify-center text-center w-48">
          <span className="text-lg font-bold overflow-hidden whitespace-nowrap text-ellipsis">
            新对话
          </span>
          <span className="text-xs text-gray-400 truncate">
            内容由AI生成，请仔细甄别
          </span>
        </div>
        <RiChatNewLine />
    </header>
  )
}
