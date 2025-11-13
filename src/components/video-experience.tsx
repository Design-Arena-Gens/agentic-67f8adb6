"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Segment = {
  index: number;
  title: string;
  summary: string;
  text: string;
  start: number;
  end: number;
};

type TranscriptEntry = {
  title: string;
  text: string;
};

type Props = {
  videoSrc: string;
  totalDuration: number;
  segments: Segment[];
  transcript: TranscriptEntry[];
};

const formatDuration = (seconds: number) => {
  const wholeSeconds = Math.floor(seconds);
  const minutes = Math.floor(wholeSeconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (wholeSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${secs}`;
};

export function VideoExperience({
  videoSrc,
  totalDuration,
  segments,
  transcript,
}: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const chapterMarkers = useMemo(
    () =>
      segments.map((segment) => ({
        ...segment,
        midpoint: (segment.start + segment.end) / 2,
      })),
    [segments],
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const time = video.currentTime;
      setCurrentTime(time);
      const index = chapterMarkers.findIndex(
        (segment) => time >= segment.start && time < segment.end,
      );
      if (index !== -1 && index !== activeIndex) {
        setActiveIndex(index);
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
    };
  }, [activeIndex, chapterMarkers]);

  const handleSelectSegment = (segment: Segment) => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = Math.max(segment.start + 0.2, 0);
    video.play().catch(() => undefined);
  };

  return (
    <section className="flex w-full flex-col gap-12">
      <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-900 via-slate-900 to-black shadow-2xl">
          <video
            ref={videoRef}
            className="h-full w-full rounded-3xl bg-black object-cover"
            controls
            preload="metadata"
            poster="/video/cover-poster.png"
            src={videoSrc}
          >
            <track kind="captions" srcLang="hi" label="Hindi" />
          </video>
          <div className="absolute inset-x-6 bottom-6 flex items-center justify-between rounded-2xl bg-black/60 px-4 py-3 text-sm text-neutral-200 backdrop-blur">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_12px_rgba(163,230,53,0.8)]" />
              <span className="font-medium">
                {isPlaying ? "प्लेबैक जारी है" : "रुका हुआ"}
              </span>
            </div>
            <span className="tabular-nums text-xs font-semibold text-lime-200 sm:text-sm">
              {formatDuration(currentTime)} / {formatDuration(totalDuration)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
          <h2 className="text-lg font-semibold text-lime-200">
            अध्याय मार्गदर्शिका
          </h2>
          <ul className="flex flex-col gap-3">
            {segments.map((segment) => {
              const isActive = segment.index === activeIndex;
              return (
                <li key={segment.index}>
                  <button
                    type="button"
                    onClick={() => handleSelectSegment(segment)}
                    className={`w-full rounded-2xl border px-4 py-3 text-left transition-all ${
                      isActive
                        ? "border-lime-400/70 bg-lime-400/10 text-white shadow-lg shadow-lime-500/20"
                        : "border-white/10 bg-white/5 text-neutral-100 hover:border-lime-400/50 hover:bg-lime-400/10"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-lime-200">
                      <span>अध्याय {segment.index + 1}</span>
                      <span>
                        {formatDuration(segment.start)} -{" "}
                        {formatDuration(segment.end)}
                      </span>
                    </div>
                    <p className="mt-1 text-base font-semibold text-white">
                      {segment.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-200">
                      {segment.summary}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
        <h3 className="text-xl font-semibold text-white">
          पूरा ट्रांसक्रिप्ट पढ़ें
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-200">
          यदि आप वीडियो स्क्रिप्ट को पढ़ना या अपनी नोटबुक में सुरक्षित करना चाहें तो नीचे दिए गए अनुच्छेद सहायक होंगे। प्रत्येक भाग
          उसी क्रम में व्यवस्थित है जिस क्रम में वीडियो आगे बढ़ता है।
        </p>
        <div className="mt-6 flex flex-col gap-6">
          {transcript.map((entry, idx) => (
            <article
              key={`${entry.title}-${idx}`}
              className="rounded-3xl border border-white/10 bg-black/40 p-5 text-neutral-100 shadow-inner shadow-black/30"
            >
              <h4 className="text-lg font-semibold text-lime-200">
                {idx + 1}. {entry.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-neutral-100">
                {entry.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
