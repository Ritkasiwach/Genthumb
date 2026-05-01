import { CheckIcon, ChevronRightIcon, VideoIcon } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
    const navigate = useNavigate();
    const specialFeatures = [
        "No design skills needed",
        "Lightning fast generation",
        "High CTR templates",
    ];

    return (
        <div className="relative px-4 md:px-16 lg:px-24 xl:px-32 overflow-hidden">
            {/* Background glows */}
            <div className="absolute top-20 -z-10 left-1/6 size-72 bg-violet-600 blur-[300px]"></div>
            <div className="absolute top-40 -z-10 right-1/6 size-56 bg-cyan-600/50 blur-[250px]"></div>

            {/* Two-column hero layout */}
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 mt-32 lg:mt-40">
                {/* Left: Text Content */}
                <div className="flex flex-col max-lg:items-center lg:items-start lg:w-[55%]">
                    <motion.a href="https://prebuiltui.com?utm_source=pixels" className="group flex items-center gap-2 rounded-full p-1 pr-3 text-violet-100 bg-violet-200/15"
                        initial={{ y: -20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <span className="bg-violet-700 text-white text-xs px-3.5 py-1 rounded-full">
                            NEW
                        </span>
                        <p className="flex items-center gap-1">
                            <span>Generate your thumbnails for free</span>
                            <ChevronRightIcon size={16} className="group-hover:translate-x-0.5 transition duration-300" />
                        </p>
                    </motion.a>

                    <motion.h1 className="text-4xl/[1.15] sm:text-5xl/[1.15] md:text-6xl/[1.15] font-medium max-lg:text-center lg:text-left mt-6"
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                    >
                       No design skills? No problem.
                    </motion.h1>

                    <motion.p className="text-base max-lg:text-center lg:text-left text-slate-300 max-w-lg mt-6"
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                       Create stunning thumbnails for your videos using AI in just a few clicks.</motion.p>

                    <motion.div className="flex items-center gap-4 mt-8"
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <button className="flex items-center gap-2 border border-violet-700/50 hover:bg-violet-950/50 transition rounded-full px-6 h-11">
                            <VideoIcon strokeWidth={1} />
                            <span> See how it works</span>
                        </button>
                    </motion.div>

                    <div className="flex flex-wrap max-lg:justify-center items-center gap-4 md:gap-8 mt-8">
                        {specialFeatures.map((feature, index) => (
                            <motion.p className="flex items-center gap-2" key={index}
                                initial={{ y: 30, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.3 }}
                            >
                                <CheckIcon className="size-5 text-cyan-400" />
                                <span className="text-slate-400">{feature}</span>
                            </motion.p>
                        ))}
                    </div>
                </div>

                {/* Right: Logo Brand Visual */}
                <motion.div className="lg:w-[45%] flex items-center justify-center"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, damping: 50, mass: 1 }}
                >
                    <div className="relative">
                        <div className="absolute -inset-12 bg-violet-600/20 blur-3xl rounded-full animate-pulse"></div>
                        <div className="absolute -inset-8 bg-cyan-500/10 blur-2xl rounded-full"></div>
                        <img src="/genthumb-logo.png" alt="GenThumb AI" className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full object-cover ring-2 ring-violet-500/30 shadow-2xl shadow-violet-500/20" />
                    </div>
                </motion.div>
            </div>

        </div>
    );
}