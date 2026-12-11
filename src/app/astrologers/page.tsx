"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import SingleAstrologerProfile from "@/components/sections/SingleAstrologerProfile";

function AstrologerRedirectView() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const mode = typeParam === "audio" || typeParam === "call" ? "audio" : "chat";
  return <SingleAstrologerProfile defaultMode={mode} />;
}

export default function AstrologersPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fff8e8]" />}>
      <AstrologerRedirectView />
    </Suspense>
  );
}
