import React, { Suspense } from "react";
import SiteHeader from "@/components/SiteHeader";
import GuidedCheckFlow from "@/components/GuidedCheckFlow";

export default function CheckPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 text-sm text-[#4A525D]">
              Loading spatial audit...
            </div>
          }
        >
          <GuidedCheckFlow />
        </Suspense>
      </main>
    </div>
  );
}
