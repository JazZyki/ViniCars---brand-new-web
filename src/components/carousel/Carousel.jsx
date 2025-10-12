import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Carousel({ slides, interval = 5000 }) {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((i) => (i === slides.length - 1 ? 0 : i + 1));
        }, interval);
        return () => clearInterval(timer);
    }, [slides.length, interval]);

    const prev = () =>
        setCurrent((i) => (i === 0 ? slides.length - 1 : i - 1));
    const next = () =>
        setCurrent((i) => (i === slides.length - 1 ? 0 : i + 1));

    return (
        <div className="relative w-full mx-auto overflow-hidden">
            {/* === SLIDES === */}
            <div className="relative h-[70vh] md:h-[85vh]">
                {slides.map((slide, i) => (
                    <div
                        key={i}
                        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${i === current ? "opacity-100 z-10" : "opacity-0 z-0"
                            }`}
                    >
                        {/* Background image */}
                        <img
                            src={slide.image}
                            alt={slide.title || `Slide ${i + 1}`}
                            className="w-full h-full object-cover"
                        />

                        {/* === Overlay === */}
                        <div
                            className={`absolute inset-0 flex flex-col justify-end items-start p-6 md:py-24 md:px-20 bg-black/30 dark:bg-black/50  text-white transition-all duration-700 ${i === current
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-12"
                                }`}
                        >
                            {slide.title && (
                                <h2 className="text-3xl md:text-5xl uppercase max-w-xl w-max font-bold mb-4 drop-shadow-md animate-fade-up">
                                    {slide.title}
                                    <span className="block w-64 h-1 mt-4 bg-primary"></span>
                                </h2>
                            )}
                            {slide.text && (
                                <p className="text-lg md:text-xl max-w-2xl mb-6 text-gray-200">
                                    {slide.text}
                                </p>
                            )}
                            {slide.button && (
                                <a
                                    href={slide.button.href}
                                    className="px-6 py-3 bg-transparent hover:bg-secondary text-white border-2 border-white hover:border-secondary shadow-lg transition-all duration-300"
                                >
                                    {slide.button.label}
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* === NAVIGATION BUTTONS === */}
            <button
                onClick={prev}
                className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/60 text-white transition z-10"
                aria-label="Previous slide"
            >
                <ChevronLeft size={32} />
            </button>
            <button
                onClick={next}
                className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/60 text-white transition z-10"
                aria-label="Next slide"
            >
                <ChevronRight size={32} />
            </button>

            {/* === INDICATORS === */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        className={`w-3 h-3 rounded-full transition-all ${i === current
                                ? "bg-primary dark:bg-blue-400 scale-125"
                                : "bg-transparen border-2 border-primary dark:bg-gray-600"
                            }`}
                        onClick={() => setCurrent(i)}
                    ></button>
                ))}
            </div>
        </div>
    );
}
