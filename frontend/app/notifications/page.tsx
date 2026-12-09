"use client";

import { AppShell } from "../components/AppShell";
import { AlertsView } from "../../features/alerts/components/AlertsView";

export default function NotificationsPage() {
  return (
    <AppShell activePath="notifications">
      <AlertsView />
    </AppShell>
  );
}
