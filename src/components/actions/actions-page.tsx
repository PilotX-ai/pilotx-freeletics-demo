import { ActionsSidebar } from "./actions-sidebar";
import { ActionsList } from "./actions-list";
import { ActionDetail } from "./action-detail";

export function ActionsPage() {
  return (
    <div className="flex h-full">
      <ActionsSidebar />
      <ActionsList />
      <ActionDetail />
    </div>
  );
}
