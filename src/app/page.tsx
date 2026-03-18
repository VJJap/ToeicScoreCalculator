import { Calculator } from "@/components/Calculator";
import { Sparkles } from "lucide-react";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "ระบบคำนวณคะแนน TOEIC",
    "description": "ประเมินคะแนน TOEIC Listening & Reading ของคุณอย่างแม่นยำ พร้อมเทียบระดับ CEFR",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "THB"
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-slate-50 to-indigo-50 flex flex-col items-center justify-center p-6 md:p-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-100/50 border border-blue-200 text-blue-600 text-sm font-bold tracking-wide animate-fade-in">
            <Sparkles size={14} />
            <span>ETS STANDARD APPROXIMATION</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            ระบบคำนวณคะแนน <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">TOEIC</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium max-w-md mx-auto">
            ประเมินคะแนนของคุณเบื้องต้น พร้อมบอกระดับ CEFR ทันที
          </p>
        </div>

        {/* Content */}
        <Calculator />

        {/* Footer */}
        <footer className="mt-16 text-center">
          <p className="text-slate-400 text-xs font-medium uppercase tracking-widest leading-loose">
            * การคำนวณนี้เป็นการประมาณการเบื้องต้น <br />
            คะแนนจริงขึ้นอยู่กับตารางการแปลงคะแนนของข้อสอบชุดนั้นๆ
          </p>
        </footer>
      </div>
    </main>
  );
}
