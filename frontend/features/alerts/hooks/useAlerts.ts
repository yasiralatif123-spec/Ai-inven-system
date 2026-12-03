"use client";

import { useContext } from "react";
import {
  AlertsContext,
  type AlertsContextValue,
} from "../components/AlertsProvider";

export function useAlerts(): AlertsContextValue {
  const context = useContext(AlertsContext);
  if (!context) {
    throw new Error("useAlerts must be used within AlertsProvider");
  }
  return context;
}
