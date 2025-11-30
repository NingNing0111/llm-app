import { createFileRoute } from "@tanstack/react-router";
import HomePage from "@/page/Home";

export const Route = createFileRoute("/")({
  component: HomeComponent,
  staticData: {
    title: "对话",
  },
});

function HomeComponent() {
  return <HomePage />;
}
