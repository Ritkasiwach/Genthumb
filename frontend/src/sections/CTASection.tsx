'use client'
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

export default function CTASection() {
    const navigate = useNavigate();
    return (
        <motion.div className="max-w-5xl py-20 mt-40 md:w-full max-md:mx-4 md:mx-auto flex flex-col items-center text-center bg-linear-to-b from-violet-900/80 to-indigo-950 rounded-3xl px-8 text-white relative overflow-hidden"
            initial={{ y: 150, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
        >
            {/* Decorative glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-violet-500/20 blur-3xl rounded-full"></div>

            <div>
                <motion.h1 className="text-4xl md:text-[52px] md:leading-tight font-semibold bg-linear-to-r from-white to-cyan-400 text-transparent bg-clip-text relative"
                    initial={{ y: 80, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                >
                    Ready to go viral?
                </motion.h1>
                <motion.p className="bg-linear-to-r from-white to-cyan-400 text-transparent bg-clip-text text-lg mt-4 max-w-xl mx-auto"
                    initial={{ y: 80, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, damping: 70, mass: 1 }}
                >
                    Join thousands of creators supercharging their views with AI-powered thumbnail design.
                </motion.p>
            </div>
            <motion.button onClick={()=> navigate('/generate')} className="px-12 py-3.5 text-slate-800 bg-white hover:bg-slate-200 rounded-full text-sm mt-8 font-medium shadow-lg transition-all"
                initial={{ y: 80, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
            >
                Generate free thumbnails
            </motion.button>
        </motion.div>
    );
}