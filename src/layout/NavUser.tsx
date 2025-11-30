import { Menu } from "@mantine/core";
import { AiOutlineMore } from "react-icons/ai";
import { FiHelpCircle, FiLogOut, FiSettings, FiUser } from "react-icons/fi";
import { cn } from "@/lib/utils";
import useSidebar from "@/store/useSidebar";
import { Navigate, useNavigate } from "@tanstack/react-router";

const NavUser = () => {
  const { isOpen, close } = useSidebar();
  const navigate = useNavigate();
  const handleMenuNavigate = (path: string) => {
    if (window.innerWidth < 640) {
      close();
    }
    navigate({ to: path });
  };
  return (
    <div
      className={cn("border-t transition-all duration-300", {
        "p-3 h-16": isOpen,
        "p-1 h-12": !isOpen,
        "hidden sm:block": !isOpen,
      })}
    >
      <div
        className={cn("flex items-center rounded-lg transition-all w-full", {
          "gap-3 p-2 justify-between": isOpen,
          "justify-center h-full": !isOpen,
        })}
      >
        {/* 用户头像 */}
        <div
          className={cn(
            "bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center shrink-0 text-white",
            {
              "size-8 text-sm": isOpen,
              "size-6 text-xs": !isOpen,
            }
          )}
        >
          <span>U</span>
        </div>

        {/* 文本区域 */}
        {isOpen && (
          <div className="transition-all duration-300 overflow-hidden">
            <div className="text-sm font-medium text-gray-900">用户名</div>
            <div className="text-xs text-gray-500">user@example.com</div>
          </div>
        )}

        {/* More 菜单 */}
        {isOpen && (
          <Menu
            width={180}
            transitionProps={{ transition: "pop", duration: 150 }}
            position="top-end"
            offset={4}
          >
            <Menu.Target>
              <button
                className={cn(
                  "p-1.5 rounded-lg transition-colors",
                  "text-gray-500 hover:text-gray-700",
                  "hover:bg-gray-100 active:bg-gray-200"
                )}
              >
                <AiOutlineMore className="size-5" />
              </button>
            </Menu.Target>

            <Menu.Dropdown>
              {/* <Menu.Item
                leftSection={<FiUser size={16} />}
                onClick={() => console.log("个人中心 clicked")}
              >
                个人中心
              </Menu.Item> */}
              <Menu.Item
                leftSection={<FiSettings size={16} />}
                onClick={() => handleMenuNavigate("/settings")}
              >
                设置
              </Menu.Item>
              {/* <Menu.Item
                leftSection={<FiHelpCircle size={16} />}
                onClick={() => handleMenuNavigate("/setting")}
              >
                帮助中心
              </Menu.Item> */}

              <Menu.Divider />

              <Menu.Item
                color="red"
                leftSection={<FiLogOut size={16} />}
                onClick={() => console.log("Logout clicked")}
              >
                退出登录
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        )}
      </div>
    </div>
  );
};

export default NavUser;
