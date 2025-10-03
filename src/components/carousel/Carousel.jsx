import { useState, useEffect } from "react";

export default function Carousel({ slides, interval = 4000 }) {
    const [current, setCurrent] = useState(0);

    // Automatický posun slidů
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
        <div className="relative w-full max-w-4xl mx-auto">
            {/* Slides */}
            <div className="overflow-hidden rounded-lg relative h-[550px]">
                {slides.map((src, i) => (
                    <img
                        key={i}
                        src={src}
                        alt={`Slide ${i + 1}`}
                        className={`absolute inset-0 w-full h-auto transition-opacity duration-700 ease-in-out ${i === current ? "opacity-100 z-10" : "opacity-0 z-0"
                            }`}
                    />
                ))}
            </div>

            {/* Navigation buttons */}
            <button
                onClick={prev}
                className="absolute top-1/2 left-2 -translate-y-1/2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-3 py-1 rounded z-20"
            >
                ◀
            </button>
            <button
                onClick={next}
                className="absolute top-1/2 right-2 -translate-y-1/2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-3 py-1 rounded z-20"
            >
                ▶
            </button>

            {/* Indicators */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        className={`w-3 h-3 rounded-full ${i === current
                                ? "bg-blue-500 dark:bg-blue-400"
                                : "bg-gray-400 dark:bg-gray-600"
                            }`}
                        onClick={() => setCurrent(i)}
                    ></button>
                ))}
            </div>
        </div>
    );
}
