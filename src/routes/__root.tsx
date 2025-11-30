import { createRootRoute } from "@tanstack/react-router";

import { BaseLayout } from "@/layout";
export const Route = createRootRoute({
  component: RootComponent,
});

// 布局 root
function RootComponent() {
  return <BaseLayout />;
}
