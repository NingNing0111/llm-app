import Sender from "./Sender";
import Welcome from "./Welcome";

const DefaultChat = () => {
  return (
    <>
      <div className="h-full flex flex-col justify-between">
        {/* Welcome部分 */}
        <div className="flex justify-center flex-col items-center flex-1">
          <Welcome />
        </div>

        {/* 底下发送框 */}
        <div className="h-1/5 flex flex-col justify-between">
        {/* TODO */}
          <div></div>
          <Sender />
        </div>
      </div>
    </>
  );
};

export default DefaultChat;
