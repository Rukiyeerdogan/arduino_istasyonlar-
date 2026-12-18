"use client";

import React from "react";
import { AccessibilityBar } from "@/components/AccessibilityBar";
import { StationExplorer } from "@/components/StationExplorer";
import { SensorProjectWorkshop } from "@/components/SensorProjectWorkshop";
import { useAccessibility } from "@/context/AccessibilityContext";

export default function HomePage() {
  const { activeView } = useAccessibility();

  return (
    <div className="min-h-screen flex flex-col">
      <AccessibilityBar />
      {activeView === "stations" ? (
        <StationExplorer />
      ) : (
        <SensorProjectWorkshop />
      )}
    </div>
  );
}
