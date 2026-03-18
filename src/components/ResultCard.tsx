"use client";

import React from "react";
import { motion } from "framer-motion";
import { ToeicResult } from "@/utils/calculateToeic";
import { Trophy, Headphones, BookOpen, Info } from "lucide-react";

interface ResultCardProps {
    result: ToeicResult;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 overflow-hidden rounded-3xl bg-white/70 backdrop-blur-xl border border-white/40 shadow-2xl shadow-blue-500/10"
        >
            {/* Header with CEFR Level */}
            <div className={`px-6 py-4 flex items-center justify-between border-b border-white/20 ${result.cefrColorClass}`}>
                <div className="flex items-center space-x-2">
                    <Trophy size={20} />
                    <span className="font-bold tracking-wide uppercase text-sm">CEFR Level</span>
                </div>
                <span className="font-black text-lg">{result.cefrLevel}</span>
            </div>

            <div className="p-8">
                {/* Total Score Hero */}
                <div className="text-center mb-8 relative">
                    <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
                        <span className="text-[120px] font-black">TOEIC</span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium uppercase tracking-widest mb-1">Estimated Total Score</p>
                    <div className="flex justify-center items-baseline space-x-1">
                        <h2 className="text-7xl font-black text-slate-900 tracking-tighter">
                            {result.totalScore}
                        </h2>
                        <span className="text-slate-400 font-bold text-xl">/ 990</span>
                    </div>
                </div>

                {/* Breakdown Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100">
                        <div className="flex items-center space-x-2 text-slate-500 mb-2">
                            <Headphones size={16} />
                            <span className="text-xs font-bold uppercase tracking-wider">Listening</span>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="text-2xl font-bold text-slate-800">{result.listeningScaled}</span>
                            <span className="text-xs text-slate-400 font-medium">Raw: {result.listeningRaw}</span>
                        </div>
                    </div>

                    <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100">
                        <div className="flex items-center space-x-2 text-slate-500 mb-2">
                            <BookOpen size={16} />
                            <span className="text-xs font-bold uppercase tracking-wider">Reading</span>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="text-2xl font-bold text-slate-800">{result.readingScaled}</span>
                            <span className="text-xs text-slate-400 font-medium">Raw: {result.readingRaw}</span>
                        </div>
                    </div>
                </div>

                {/* Thai Description */}
                <div className="bg-white/50 rounded-2xl p-5 border border-slate-100 flex items-start space-x-4">
                    <div className="mt-1 text-blue-500">
                        <Info size={20} />
                    </div>
                    <div>
                        <p className="text-slate-700 leading-relaxed font-medium">
                            {result.description}
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
