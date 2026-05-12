import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { useLocation } from "wouter";
import MessagingCenter from "@/components/MessagingCenter";

export default function Messaging() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-red-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-white/20">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MessageCircle className="w-6 h-6 text-red-600" />
            <h1 className="text-2xl font-bold">Messaging Center</h1>
          </div>
          <Button variant="ghost" onClick={() => navigate("/")} size="sm">
            ← Back
          </Button>
        </div>
      </div>

      <div className="container py-8">
        <MessagingCenter />
      </div>
    </div>
  );
}
