import {
  Attachments,
  AttachmentsProps,
  Sender as SenderX,
} from "@ant-design/x";
import { Button, Flex, GetRef, message } from "antd";
import React, { useEffect, useRef, useState } from "react";
import { AiOutlineAudio, AiOutlinePaperClip } from "react-icons/ai";

const IconStyle = {
  fontSize: 16,
};

const Sender: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [fileList, setFileList] = useState<AttachmentsProps["items"]>([]);

  const [open, setOpen] = React.useState(false);
  const attachmentsRef = React.useRef<GetRef<typeof Attachments>>(null);

  const senderRef = useRef<GetRef<typeof SenderX>>(null);

  // Mock send message
  useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => {
        setLoading(false);
        message.success("Send message successfully!");
      }, 3000);
      return () => {
        clearTimeout(timer);
      };
    }
  }, [loading]);

  const senderHeader = (
    <SenderX.Header
      title="Attachments"
      styles={{
        content: {
          padding: 0,
        },
      }}

      open={open}
      onOpenChange={setOpen}
      forceRender
    >
      <Attachments
        ref={attachmentsRef}
        // Mock not real upload file
        beforeUpload={() => false}
        items={fileList}
        onChange={({ fileList }) => setFileList(fileList)}
        getDropContainer={() => senderRef.current?.nativeElement}
      />
    </SenderX.Header>
  );

  return (
      <div className="mx-2 mb-4 " >
        <SenderX
        loading={loading}
        ref={senderRef}
        placeholder="发消息或按住说话"
        header={senderHeader}
        footer={(actionNode) => {
          return (
            <Flex justify="space-between" align="center">
              <Button
                style={IconStyle}
                type="default"
                icon={<AiOutlinePaperClip />}
              />
            <Flex gap="middle" > 
                <Button  shape="circle" icon={<AiOutlineAudio />} />
              {actionNode}
            </Flex>
            </Flex>
          );
        }}
        suffix={false}
        onSubmit={(v) => {
          setLoading(true);
          message.info(`Send message: ${v}`);
          senderRef.current?.clear?.();
        }}
        onCancel={() => {
          setLoading(false);
          message.error("Cancel sending!");
        }}
        autoSize={{ minRows: 1, maxRows: 1 }}
      />
      </div>
  );
};

export default Sender;
