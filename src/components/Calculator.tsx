"use client";

import React, { useState } from "react";
import { Headphones, BookOpen, Calculator as CalcIcon } from "lucide-react";
import { ScoreInput } from "./ScoreInput";
import { ResultCard } from "./ResultCard";
import { calculateToeic, ToeicResult } from "@/utils/calculateToeic";
import { AnimatePresence, motion } from "framer-motion";

export const Calculator: React.FC = () => {
    const [listening, setListening] = useState<string>("");
    const [reading, setReading] = useState<string>("");
    const [result, setResult] = useState<ToeicResult | null>(null);

    const handleCalculate = () => {
        const lRaw = parseInt(listening) || 0;
        const rRaw = parseInt(reading) || 0;

        try {
            const res = calculateToeic(lRaw, rRaw);
            setResult(res);
        } catch (error) {
            console.error(error);
            alert("กรุณากรอกคะแนน 0-100");
        }
    };

    const isInvalid = (val: string) => {
        const n = parseInt(val);
        return val !== "" && (isNaN(n) || n < 0 || n > 100);
    };

    const canCalculate = listening !== "" && reading !== "" && !isInvalid(listening) && !isInvalid(reading);

    return (
        <div className="w-full">
            <div className="bg-white/80 backdrop-blur-md rounded-[32px] p-8 md:p-10 shadow-xl shadow-slate-200/50 border border-white/40">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <ScoreInput
                        label="Listening Score (0-100)"
                        value={listening}
                        onChange={setListening}
                        icon={Headphones}
                        placeholder="เช่น 80"
                    />
                    <ScoreInput
                        label="Reading Score (0-100)"
                        value={reading}
                        onChange={setReading}
                        icon={BookOpen}
                        placeholder="เช่น 75"
                    />
                </div>

                <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCalculate}
                    disabled={!canCalculate}
                    className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg
            ${canCalculate
                            ? "bg-blue-600 text-white shadow-blue-200 hover:bg-blue-700 active:shadow-none"
                            : "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none"
                        }`}
                >
                    <CalcIcon size={20} />
                    <span>คำนวณคะแนน</span>
                </motion.button>
            </div>

            <AnimatePresence>
                {result && <ResultCard result={result} />}
            </AnimatePresence>
        </div>
    );
};
