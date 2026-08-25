"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({ children }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && !session) router.replace("/login");
  }, [isPending, session, router]);

  const user = session?.user || { name: "Amit Hasan", email: "amit@example.com" };

  if (isPending && !session) {
    return (
      <div className="min-h-screen bg-[#090d16] flex items-center justify-center text-gray-400 font-display">
        Loading…
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#090d16] text-gray-100 selection:bg-purple-600/30">
      <Sidebar user={user} />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar for dashboard on mobile & quick back button */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-[#0d121f] border-b border-[#1a2336]">
          <a
            href="/"
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-300 hover:text-white"
          >
            ← Back to Home
          </a>
          <span className="font-display text-sm font-bold text-white">JobTrack Dashboard</span>
        </div>
        <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6 w-full space-y-6 max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

