import { createFileRoute } from "@tanstack/react-router";
import SettingPage from "@/page/Setting";

export const Route = createFileRoute("/settings")({
  component: SettingComponent,
});

function SettingComponent() {
  return <SettingPage />;
}
