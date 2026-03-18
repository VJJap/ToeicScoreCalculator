export interface ToeicResult {
  listeningRaw: number;
  readingRaw: number;
  listeningScaled: number;
  readingScaled: number;
  totalScore: number;
  cefrLevel: string;
  description: string;
  cefrColorClass: string;
}

export const calculateToeic = (listeningRaw: number, readingRaw: number): ToeicResult => {
  // Input bounds check
  if (listeningRaw < 0 || listeningRaw > 100 || readingRaw < 0 || readingRaw > 100) {
    throw new Error("Invalid input: Scores must be between 0 and 100.");
  }

  // Calculation Formula
  // score = max(5, min(495, Math.round((raw * 4.95) / 5) * 5))
  const getScaled = (raw: number) => {
    if (raw === 0) return 5;
    return Math.max(5, Math.min(495, Math.round((raw * 4.95) / 5) * 5));
  };

  const listeningScaled = getScaled(listeningRaw);
  const readingScaled = getScaled(readingRaw);
  const totalScore = listeningScaled + readingScaled;

  let cefrLevel = "";
  let description = "";
  let cefrColorClass = "";

  if (totalScore >= 945) {
    cefrLevel = "C1 (Proficient)";
    description = "ใช้งานภาษาอังกฤษได้อย่างคล่องแคล่วและเป็นธรรมชาติในทุกสถานการณ์";
    cefrColorClass = "text-emerald-600 bg-emerald-50 border-emerald-200";
  } else if (totalScore >= 785) {
    cefrLevel = "B2 (Upper Intermediate)";
    description = "สื่อสารและเข้าใจเนื้อหาที่ซับซ้อนได้ดี ทำงานในสภาพแวดล้อมภาษาอังกฤษได้";
    cefrColorClass = "text-blue-600 bg-blue-50 border-blue-200";
  } else if (totalScore >= 550) {
    cefrLevel = "B1 (Intermediate)";
    description = "สื่อสารในชีวิตประจำวันและการทำงานทั่วไปได้ เข้าใจประเด็นหลักของเรื่องได้ชัดเจน";
    cefrColorClass = "text-indigo-600 bg-indigo-50 border-indigo-200";
  } else if (totalScore >= 225) {
    cefrLevel = "A2 (Elementary)";
    description = "สื่อสารประโยคพื้นฐานง่ายๆ ที่คุ้นเคยในชีวิตประจำวันได้";
    cefrColorClass = "text-amber-600 bg-amber-50 border-amber-200";
  } else if (totalScore >= 120) {
    cefrLevel = "A1 (Beginner)";
    description = "เข้าใจคำศัพท์และวลีที่ง่ายมากๆ แนะนำตัวและถามตอบเรื่องส่วนตัวเบื้องต้นได้";
    cefrColorClass = "text-orange-600 bg-orange-50 border-orange-200";
  } else {
    cefrLevel = "Below A1";
    description = "ระดับเริ่มต้น ควรปูพื้นฐานคำศัพท์และไวยากรณ์เบื้องต้นใหม่";
    cefrColorClass = "text-red-600 bg-red-50 border-red-200";
  }

  return {
    listeningRaw,
    readingRaw,
    listeningScaled,
    readingScaled,
    totalScore,
    cefrLevel,
    description,
    cefrColorClass,
  };
};
