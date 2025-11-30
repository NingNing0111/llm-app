import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Sender from "./Sender";

const Welcome = () => {
  return (
    <>
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center justify-center text-center px-6 py-10 sm:py-20">
          {/* Avatar */}
          <Avatar className="w-28 h-28 sm:w-32 sm:h-32 mb-6 shadow-lg ring-2 ring-blue-500/30">
            <AvatarImage
              src="https://pgthinker.me/wp-content/uploads/2024/10/WeChatd0bbda5c8493abf38997bc0c6618ddda.jpg"
              alt="@evilrabbit"
              className="object-cover"
            />
            <AvatarFallback>ER</AvatarFallback>
          </Avatar>

          {/* 主标题 */}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
            有什么我能帮助你的？
          </h1>

          {/* 副标题 */}
          <p className="text-base sm:text-lg text-gray-500 max-w-md">
            我可以回答问题、编程辅助、生成内容、翻译，以及更多。
          </p>
        </div>
      </div>

      {/* 底部区域：放 Sender（始终在底部） */}

      <Sender />
    </>
  );
};

export default Welcome;
