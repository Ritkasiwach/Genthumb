'use client'
import SectionTitle from "../components/SectionTitle";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { featuresData } from "../data/features";
import type { IFeature } from "../types";
import { useNavigate } from "react-router-dom";

export default function FeaturesSection() {
    const navigate = useNavigate();
    return (
        <div id="features" className="px-4 md:px-16 lg:px-24 xl:px-32">
            <SectionTitle text1="Features" text2="Why use our generator?" text3="Create stunning thumbnails that get clicks without any hassle" />

            {/* Bento Grid Layout - 1 large card + 2 stacked cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-16 max-w-5xl mx-auto">
                {featuresData.map((feature: IFeature, index: number) => (
                    <motion.div key={index} className={`${index === 0 ? 'md:row-span-2' : ''} ${index === 1 ? 'p-px rounded-[17px] bg-linear-to-br from-violet-500 to-cyan-600' : ''}`}
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <div className={`${index === 0 ? 'p-8 md:p-10' : 'p-6'} rounded-2xl space-y-4 border border-white/10 bg-[#0a0a1f] h-full`}>
                            <div className={`${index === 0 ? 'p-3 rounded-xl bg-violet-500/10 w-max' : ''}`}>
                                <img src={feature.icon} alt={feature.title} className={index === 0 ? 'size-7' : ''} />
                            </div>
                            <h3 className={`${index === 0 ? 'text-2xl' : 'text-base'} font-medium text-white`}>
                                {feature.title}
                            </h3>
                            <p className={`text-slate-400 ${index === 0 ? 'text-base max-w-md' : 'line-clamp-2'} pb-2`}>
                                {feature.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Generate CTA */}
            <motion.div className="flex justify-center mt-12"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                <button onClick={() => navigate('/generate')} className="bg-linear-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white rounded-full px-8 h-12 shadow-lg shadow-violet-500/25 transition-all text-base font-medium">
                    Generate now
                </button>
            </motion.div>

            {/* Showcase area - reversed layout (text left, image right) */}
            <div className="mt-40 relative mx-auto max-w-5xl">
                <div className="absolute -z-50 size-100 -top-10 -right-20 aspect-square rounded-full bg-violet-500/30 blur-3xl"></div>
                <motion.p className="text-slate-300 text-lg text-right max-w-3xl ml-auto"
                    initial={{ y: 150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >

                 Our AI understands what makes a video go viral and designs thumbnails accordingly.

 </motion.p>
                <div className="grid grid-cols-1 md:grid-cols-3 mt-8 gap-10">
                    <motion.div className="md:col-span-1 flex flex-col justify-center"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <img src="/assets/features-showcase-2.png" alt="features showcase" width={1000} height={500} className="hover:-translate-y-0.5 transition duration-300" />
                        <h3 className="text-[24px]/7.5 text-slate-300 font-medium mt-6">Boost your views with AI-optimized designs</h3>
                        <p className="text-slate-300 mt-2">Stop guessing and start ranking. Our AI creates designs proven to capture attention.</p>
                        <a href="https://prebuiltui.com" className="group flex items-center gap-2 mt-4 text-cyan-400 hover:text-cyan-300 transition">
                           Start generating free
                            <ArrowUpRight className="size-5 group-hover:translate-x-0.5 transition duration-300" />
                        </a>
                    </motion.div>
                    <motion.div className="md:col-span-2"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                    >
                        <img className="h-full w-auto rounded-xl" src="/assets/features-showcase-1.png" alt="features showcase" width={1000} height={500} />
                    </motion.div>
                </div>
            </div>
        </div>
    );
}