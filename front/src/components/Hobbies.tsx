import { useState, useEffect } from "react"
import { InstagramEmbed } from "react-social-media-embed"

import akihabaraImg from "../assets/hobbies/akihabara.jpg"
import kokoImg from "../assets/hobbies/koko.jpg"
import yumeImg from "../assets/hobbies/yume.jpg"
import wgcImg from "../assets/hobbies/wgc.jpg"
import composingImg from "../assets/hobbies/composing.png"
import leftArr from "../assets/hobbies/left-arrow.png"
import rightArr from "../assets/hobbies/right-arrow.png"

import { useTranslation } from "react-i18next"


// Each section fills the viewport minus the footer (h-20 mobile, lg:h-25 desktop)
const SECTION =
    "w-full min-h-[calc(100vh-5rem)] lg:min-h-[calc(100vh-6.25rem)] flex items-center py-16"

type SectionProps = {
    eyebrow: string
    title: string
    reversed: boolean
    media: React.ReactNode
    children: React.ReactNode
}

function Section({ eyebrow, title, reversed, media, children }: SectionProps) {
    return (
        <section className={SECTION}>
            {/* Grid keeps desktop two-column, while on mobile the order is heading -> media -> description */}
            <div className="w-full max-w-6xl grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-3">
                <div
                    className={`flex flex-col items-center lg:items-start text-center lg:text-left gap-4 ${
                        reversed
                            ? "lg:col-start-1 lg:row-start-1 lg:self-end"
                            : "lg:col-start-2 lg:row-start-1 lg:self-end"
                    }`}
                >
                    <span className="text-xs md:text-sm font-semibold tracking-[0.35em] uppercase text-gray-600">
                        {eyebrow}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">{title}</h2>
                    <span className="block h-1 w-14 rounded-full bg-gray-600" />
                </div>

                <div
                    className={`flex justify-center lg:row-start-1 lg:row-span-2 lg:self-center ${
                        reversed ? "lg:col-start-2" : "lg:col-start-1"
                    }`}
                >
                    {media}
                </div>

                <div
                    className={`text-base md:text-lg font-light leading-relaxed text-gray-700 max-w-prose text-center lg:text-left mx-auto lg:mx-0 ${
                        reversed
                            ? "lg:col-start-1 lg:row-start-2 lg:self-start"
                            : "lg:col-start-2 lg:row-start-2 lg:self-start"
                    }`}
                >
                    {children}
                </div>
            </div>
        </section>
    )
}

function MediaFrame({ className = "", children }: { className?: string; children: React.ReactNode }) {
    return (
        <div className={`rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5 bg-black/5 ${className}`}>
            {children}
        </div>
    )
}

function Hobbies() {
    const { t } = useTranslation()
    const [currentIdx, setIdx] = useState(0)
    const [isHover, setImgMove] = useState(false)
    const [touchStartX, setTouchStartX] = useState(0)

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStartX(e.touches[0].clientX)
    }

    const handleTouchEnd = (e: React.TouchEvent) => {
        const diff = touchStartX - e.changedTouches[0].clientX
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                goNextImg()
            } else {
                goPrevImg()
            }
        }
    }

    const imgs = [
        <InstagramEmbed className="max-w-full" width="100%" url="https://www.instagram.com/p/DGhUhuFsnBu/" />,
        <InstagramEmbed className="max-w-full" width="100%" url="https://www.instagram.com/p/DVYXzDlj1ti/" />,
        <img className="w-full h-full object-cover" src={akihabaraImg} alt="akihabara" />,
        <img className="w-full h-full object-cover" src={wgcImg} alt="wgc" />,
        <img className="w-full h-full object-cover" src={yumeImg} alt="yumeArcade" />,
        <img className="w-full h-full object-cover" src={kokoImg} alt="kokoArcade" />,
    ]

    const subs = [
        t("hobbies_travel_item1"),
        t("hobbies_travel_item2"),
        t("hobbies_travel_item3"),
        t("hobbies_travel_item4"),
        t("hobbies_travel_item5"),
        t("hobbies_travel_item6"),
    ]

    useEffect(() => {
        const interval = setInterval(() => {
            if (!isHover) {
                goNextImg()
            }
        }, 5000)
        return () => clearInterval(interval)
    })

    const goPrevImg = () => {
        setIdx((prevIdx) => (prevIdx > 0 ? prevIdx - 1 : imgs.length - 1))
    }
    const goNextImg = () => {
        setIdx((prevIdx) => (prevIdx < imgs.length - 1 ? prevIdx + 1 : 0))
    }

    const toggleHover = () => {
        setImgMove((prevStatus) => !prevStatus)
    }

    const carousel = (
        <div className="w-full max-w-md flex flex-col items-center gap-4">
            <div
                className="relative w-full rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5 bg-white/50"
                onMouseEnter={toggleHover}
                onMouseLeave={toggleHover}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${currentIdx * 100}%)` }}
                >
                    {imgs.map((content, i) => (
                        <div
                            key={i}
                            className="w-full flex-shrink-0 h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden"
                        >
                            {content}
                        </div>
                    ))}
                </div>
                <button
                    aria-label="Previous slide"
                    className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/85 backdrop-blur shadow-md items-center justify-center hover:bg-white transition"
                    onClick={goPrevImg}
                >
                    <img className="w-5 h-5" src={leftArr} alt="" />
                </button>
                <button
                    aria-label="Next slide"
                    className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/85 backdrop-blur shadow-md items-center justify-center hover:bg-white transition"
                    onClick={goNextImg}
                >
                    <img className="w-5 h-5" src={rightArr} alt="" />
                </button>
            </div>
            <p className="text-sm md:text-base text-gray-600 text-center min-h-[2.5rem]">{subs[currentIdx]}</p>
            <div className="flex gap-2">
                {imgs.map((_, i) => (
                    <button
                        key={i}
                        aria-label={`Go to slide ${i + 1}`}
                        onClick={() => setIdx(i)}
                        className={`h-2.5 rounded-full transition-all ${
                            i === currentIdx ? "w-6 bg-gray-600" : "w-2.5 bg-black/20 hover:bg-black/40"
                        }`}
                    />
                ))}
            </div>
        </div>
    )

    return (
        <div className="hobbies w-full" style={{ fontFamily: "'Noto Sans', 'Noto Sans KR', sans-serif" }}>
            <script async src="//www.instagram.com/embed.js"></script>
            <header className="w-full max-w-6xl pt-6 pb-2 lg:pt-5 text-center lg:text-left">
                <h1 className="mt-2 text-5xl md:text-6xl font-black tracking-tight text-gray-900">{t("hobbies_title")}</h1>
                <p className="mt-3 mx-auto lg:mx-0 text-base md:text-lg font-light text-gray-600 max-w-prose">
                    {t("hobbies_desc")}
                </p>
            </header>

            <Section eyebrow="01 — Travel" title={t("hobbies_travel_title")} reversed={false} media={carousel}>
                {t("hobbies_travel_desc")}
            </Section>

            <Section
                eyebrow="02 — Rhythm"
                title="Rhythm Game - Feets"
                reversed={true}
                media={
                    <MediaFrame className="w-full max-w-2xl">
                        <iframe
                            className="yt w-full aspect-video block"
                            src="https://www.youtube.com/embed/k6-kZOpJymU?si=-GjUkQLdCU2QX4M7&amp;start=60"
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        ></iframe>
                    </MediaFrame>
                }
            >
                {t("hobbies_rhythm_desc")}
            </Section>

            <Section
                eyebrow="03 — Rhythm"
                title={t("hobbies_rhythm_hand_title")}
                reversed={false}
                media={
                    <MediaFrame className="w-full max-w-2xl">
                        <iframe
                            className="yt w-full aspect-video block"
                            src="https://www.youtube.com/embed/FAlUwCnmMck?si=xuptKf3Vab2rdl6N&amp;start=73"
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        ></iframe>
                    </MediaFrame>
                }
            >
                {t("hobbies_rhythm_hand_desc")}
            </Section>

            <Section
                eyebrow="04 — Music"
                title={t("hobbies_music_title")}
                reversed={true}
                media={
                    <MediaFrame className="w-full max-w-2xl">
                        <img className="w-full h-auto block" src={composingImg} alt="composing screenshot" />
                    </MediaFrame>
                }
            >
                {t("hobbies_music_desc")}
            </Section>
        </div>
    )
}
export default Hobbies
