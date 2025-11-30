import { createFileRoute } from "@tanstack/react-router";
import ModelSettingPage from "@/page/Channel";

export const Route = createFileRoute("/general")({
  component: ModelSettingComponent,
});

function ModelSettingComponent() {
  return <ModelSettingPage />;
}
