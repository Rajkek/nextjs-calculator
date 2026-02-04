"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
];

export default function Calculator() {
    const [value, setValue] = useState("0");

    const handleClick = (btn: string) => {
        if (btn === "=") {
            try {
                setValue(String(eval(value)));
            } catch {
                setValue("Błąd");
            }
            return;
        }

        if (value === "0" || value === "Błąd") {
            setValue(btn);
        } else {
            setValue(value + btn);
        }
    };

    const clear = () => setValue("0");

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-black p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Card className="w-80 rounded-2xl shadow-2xl bg-white/95">
                    <CardContent className="p-6">
                        <div className="mb-4 bg-black text-white rounded-xl p-4 text-right text-3xl font-mono overflow-hidden">
                            {value}
                        </div>

                        <div className="grid grid-cols-4 gap-3">
                            <Button
                                onClick={clear}
                                className="col-span-4 bg-red-500 hover:bg-red-600 rounded-xl"
                            >
                                AC
                            </Button>

                            {buttons.map((btn) => (
                                <Button
                                    key={btn}
                                    onClick={() => handleClick(btn)}
                                    className={`rounded-xl text-lg font-semibold ${
                                        ["/", "*", "-", "+", "="].includes(btn)
                                            ? "bg-indigo-500 hover:bg-indigo-600 text-white"
                                            : "bg-gray-100 hover:bg-gray-200 text-black"
                                    }`}
                                >
                                    {btn}
                                </Button>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
