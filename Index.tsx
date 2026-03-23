import { useAuth } from "@/hooks/useAuth";
import { Navigate, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen, Sparkles, Brain, ClipboardList } from "lucide-react";

export default function Index() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) return null;
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary mb-6 animate-scale-in">
          <BookOpen className="h-10 w-10 text-primary-foreground" />
        </div>
        <h1 className="text-5xl font-bold tracking-tight animate-fade-in-up">词卡</h1>
        <p className="mt-4 text-xl text-muted-foreground max-w-md animate-fade-in-up">
          จดบันทึกคำศัพท์จีนของคุณ เรียนรู้ด้วย Flashcard และทดสอบตัวเองด้วย Quiz
        </p>
        <div className="mt-8 flex gap-4 animate-fade-in-up">
          <Button size="lg" onClick={() => navigate("/auth")} className="text-base px-8">
            เริ่มต้นใช้งาน
          </Button>
        </div>

        {/* Features */}
        <div className="mt-20 grid gap-6 sm:grid-cols-3 max-w-3xl w-full">
          {[
            { icon: Sparkles, title: "แผงพินอินอัจฉริยะ", desc: "พิมพ์พินอินพร้อมวรรณยุกต์ได้ง่ายๆ" },
            { icon: Brain, title: "ระบบช่วยจำ", desc: "Spaced Repetition ช่วยให้จำได้แม่น" },
            { icon: ClipboardList, title: "Quiz ทดสอบ", desc: "ทดสอบความรู้หลังเรียนทุกครั้ง" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl border bg-card p-6 text-left animate-fade-in-up">
              <Icon className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-bold text-lg">{title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
