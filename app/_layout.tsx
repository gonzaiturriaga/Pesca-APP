import { StatusBar } from "expo-status-bar";
import React from "react";
import { AppProvider } from "@/components/AppContext";
import { NativeTabs } from "@/components/ui";

export default function RootLayout() {
  return (
    <AppProvider>
      <StatusBar style="dark" />
      <NativeTabs />
    </AppProvider>
  );
}
