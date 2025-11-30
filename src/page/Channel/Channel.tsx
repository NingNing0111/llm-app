import { Page } from "@/components/page";
import { useNavigate } from "@tanstack/react-router";
import { AiOutlineLeft } from "react-icons/ai";
import { Card, Group, Text, Switch, Button, Stack, Badge } from "@mantine/core";
import { useEffect, useState } from "react";
import { LLMChannel } from "@/commands/channel";

const ChannelSettingPage = () => {
  const navigate = useNavigate();
  const handleBack = () => navigate({ to: ".." });

  const [list, setList] = useState<LLMChannel[]>([]);
  const [editing, setEditing] = useState<LLMChannel | null>(null);

  return (
    <Page
      title="模型配置"
      left={<AiOutlineLeft onClick={handleBack} size={16} />}
    >
      <Stack gap="md">
        {list.map((item) => (
          <Card withBorder key={item.id} radius="md" p="md">
            <Group justify="space-between" align="flex-start">
              <Stack gap={4}>
                <Group>
                  {item.icon && <img src={item.icon} width={28} />}
                  <Text fw={600}>{item.name}</Text>
                  <Badge>{item.channel_type}</Badge>
                </Group>

                {item.description && (
                  <Text size="sm" c="dimmed">
                    {item.description}
                  </Text>
                )}

                <Text size="sm">默认模型：{item.default_model}</Text>

                <Text size="xs" c="dimmed">
                  支持模型：{item.support_model.join(", ")}
                </Text>
              </Stack>

              <Stack align="flex-end" gap={8}>
                <Switch
                  checked={item.enabled}
                  onChange={() => {
                    // 更新启用状态
                  }}
                />

                <Button
                  size="xs"
                  variant="light"
                  onClick={() => setEditing(item)}
                >
                  编辑
                </Button>
              </Stack>
            </Group>
          </Card>
        ))}
      </Stack>
    </Page>
  );
};

export default ChannelSettingPage;
