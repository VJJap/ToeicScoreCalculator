"use client";

import React from "react";
import { LucideIcon } from "lucide-react";

interface ScoreInputProps {
    label: string;
    value: number | string;
    onChange: (value: string) => void;
    icon: LucideIcon;
    placeholder?: string;
}

export const ScoreInput: React.FC<ScoreInputProps> = ({
    label,
    value,
    onChange,
    icon: Icon,
    placeholder = "0-100",
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        if (val === "" || (/^\d+$/.test(val) && parseInt(val) <= 100)) {
            onChange(val);
        }
    };

    return (
        <div className="flex flex-col space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">{label}</label>
            <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
                    <Icon size={20} />
                </div>
                <input
                    type="text"
                    inputMode="numeric"
                    value={value}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 font-medium"
                />
            </div>
        </div>
    );
};
