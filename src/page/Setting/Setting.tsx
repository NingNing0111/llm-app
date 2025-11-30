import { Page } from "@/components/page";
import { UnstyledButton, Text, ThemeIcon } from "@mantine/core";

import { useNavigate } from "@tanstack/react-router";
import { LayoutDashboardIcon, SettingsIcon } from "lucide-react";
import { AiOutlineRight } from "react-icons/ai";

const settings = [
  {
    title: "模型服务",
    description: "配置接入的模型，支持OpenAI",
    icon: LayoutDashboardIcon,
    path: "/channel",
  },
  {
    title: "常规设置",
    description: "一些通用的设置，例如主题，国际化",
    icon: SettingsIcon,
    path: "/general",
  },
];

export const SettingPage = () => {
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    console.log("跳转了");

    navigate({ to: path });
  };

  return (
    <Page title="设置">
      <div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
        {settings.map((item, index) => (
          <div key={item.title}>
            <UnstyledButton
              onClick={() => handleNavigate(item.path)}
              className="w-full px-4 py-3 transition-colors duration-200 hover:bg-gray-50 active:bg-gray-100 flex items-center justify-between"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <ThemeIcon
                  variant="light"
                  size="lg"
                  className="flex-shrink-0"
                  color="blue"
                >
                  <item.icon size={20} />
                </ThemeIcon>
                <div className="flex flex-col min-w-0 flex-1">
                  <Text size="sm" w={500} className="text-gray-900 truncate">
                    {item.title}
                  </Text>
                  <Text size="xs" className="text-gray-500 truncate">
                    {item.description}
                  </Text>
                </div>
              </div>
              <AiOutlineRight
                size={16}
                className="flex-shrink-0 text-gray-400 ml-2"
              />
            </UnstyledButton>
            {index < settings.length - 1 && (
              <div className="border-t border-gray-200 mx-4" />
            )}
          </div>
        ))}
      </div>
    </Page>
  );
};

export default SettingPage;
