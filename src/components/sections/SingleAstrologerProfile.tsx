"use client";

import React from "react";
import Hero from "@/components/sections/Hero";

export default function SingleAstrologerProfile({
  defaultMode = "chat",
}: {
  defaultMode?: "chat" | "audio";
}) {
  return <Hero initialMode={defaultMode} />;
}
