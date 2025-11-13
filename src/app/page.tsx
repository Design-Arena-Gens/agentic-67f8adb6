import fs from "fs";
import path from "path";
import { VideoExperience } from "@/components/video-experience";

type Segment = {
  index: number;
  title: string;
  summary: string;
  text: string;
  start: number;
  end: number;
};

type MetadataPayload = {
  title: string;
  durationSeconds: number;
  segments: Segment[];
};

type TranscriptEntry = {
  title: string;
  text: string;
};

const metadataPath = path.join(
  process.cwd(),
  "public",
  "video",
  "metadata.json",
);
const transcriptPath = path.join(
  process.cwd(),
  "public",
  "video",
  "transcript.json",
);

export default function Home() {
  const metadata = JSON.parse(
    fs.readFileSync(metadataPath, "utf-8"),
  ) as MetadataPayload;
  const transcript = JSON.parse(
    fs.readFileSync(transcriptPath, "utf-8"),
  ) as TranscriptEntry[];

  const highlights = [
    metadata.segments[0],
    metadata.segments[3],
    metadata.segments[6],
    metadata.segments[metadata.segments.length - 2],
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-20 sm:px-8 lg:px-12">
        <header className="flex flex-col gap-8 rounded-[40px] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-lime-500/5 backdrop-blur lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center rounded-full border border-lime-300/40 bg-lime-300/10 px-4 py-1 text-xs font-semibold tracking-wide text-lime-100">
              हिंदी विज्ञान श्रृंखला • 10:35 मिनट
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
              {metadata.title} — बिग बैंग से पहले की विज्ञान, कल्पना और दर्शन
            </h1>
            <p className="text-base leading-relaxed text-neutral-200 sm:text-lg">
              यह 10 मिनट का वीडियो हमारे ब्रह्मांड के जन्म से पहले की संभावनाओं को सरल हिंदी में समझाता है। क्वांटम उतार-चढ़ाव,
              इन्फ्लेशन, मल्टीवर्स, चक्रीय मॉडल और दार्शनिक दृष्टिकोण के साथ हम विज्ञान की सीमाओं और भविष्य की खोजों को भी देखते हैं।
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-neutral-100">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                कुल अवधि: {(metadata.durationSeconds / 60).toFixed(1)} मिनट
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                {metadata.segments.length} अध्याय
              </span>
              <a
                href="/video/kya-tha-big-bang-se-pehle.mp4"
                className="rounded-full border border-lime-300/40 bg-lime-400/10 px-4 py-2 font-semibold text-lime-100 transition hover:border-lime-300/70 hover:bg-lime-400/20"
                download
              >
                वीडियो डाउनलोड करें
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-black/30 p-5 text-sm text-neutral-200 shadow-inner shadow-black/50 sm:w-64">
            <span className="text-xs uppercase tracking-widest text-lime-200">
              क्या सीखेंगे
            </span>
            <ul className="flex list-disc flex-col gap-1 pl-5">
              <li>विज्ञान के प्रमाण और उनकी सीमाएँ</li>
              <li>क्वांटम और कॉस्मिक सिद्धांतों की झलक</li>
              <li>दार्शनिक और आध्यात्मिक दृष्टिकोण</li>
              <li>भविष्य की खोजें और आपकी भूमिका</li>
            </ul>
          </div>
        </header>

        <VideoExperience
          videoSrc="/video/kya-tha-big-bang-se-pehle.mp4"
          totalDuration={metadata.durationSeconds}
          segments={metadata.segments}
          transcript={transcript}
        />

        <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-lime-500/10 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">
              प्रमुख अंतर्दृष्टियाँ
            </h2>
            <p className="text-sm text-neutral-200">
              पूरे वीडियो में फैली विचारधाराओं का तेज़ रिकैप। ये बिंदु आपके नोट्स या वीडियो के वर्णन बॉक्स के लिए एकदम उपयुक्त हैं।
            </p>
            <ul className="flex flex-col gap-4">
              {highlights.map((segment) => (
                <li
                  key={segment.index}
                  className="rounded-3xl border border-white/10 bg-black/40 p-5 shadow-inner shadow-black/40"
                >
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-lime-200">
                    <span>{segment.title}</span>
                    <span>
                      {segment.start.toFixed(0)}s → {segment.end.toFixed(0)}s
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-100">
                    {segment.summary}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4 rounded-3xl border border-white/10 bg-black/40 p-6 shadow-inner shadow-black/40">
            <h3 className="text-lg font-semibold text-white">
              प्रोडक्शन नोट्स
            </h3>
            <p className="text-sm leading-relaxed text-neutral-200">
              यह वीडियो पूरी तरह ऑफ़लाइन स्क्रिप्ट, gTTS आवाज़ और ffmpeg आधारित स्लाइड शो से निर्मित हुआ है। सभी संसाधन इस प्रोजेक्ट के
              भीतर उपलब्ध हैं ताकि आप अपनी तरफ़ से संशोधन कर सकें।
            </p>
            <ol className="list-decimal space-y-2 pl-5 text-sm text-neutral-200">
              <li>स्क्रिप्ट और टाइमलाइन <code className="rounded bg-white/10 px-2 py-1">public/video/metadata.json</code> में उपलब्ध है।</li>
              <li>
                ऑडियो gTTS द्वारा हिंदी आवाज़ में तैयार किया गया है, जिसे स्लाइड्स के साथ जोड़कर mp4 वीडियो बनाया गया है।
              </li>
              <li>
                यदि आप दोबारा जेनरेट करना चाहें तो <code className="rounded bg-white/10 px-2 py-1">scripts/generate_video.py</code> को चलाएँ।
              </li>
            </ol>
          </div>
        </section>

        <section className="rounded-[36px] border border-lime-300/30 bg-lime-200/10 p-8 text-lime-50 shadow-2xl shadow-lime-500/20">
          <h2 className="text-2xl font-semibold text-white">
            अपने दर्शकों से संवाद बनाए रखें
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-lime-50">
            यह पटकथा YouTube, पॉडकास्ट या कक्षा प्रस्तुति—किसी भी माध्यम के लिए तैयार है। रिकॉर्डिंग के बाद विवरण बॉक्स में अध्याय समय
            अवश्य जोड़ें और दर्शकों से उनकी कल्पनाएँ साझा करने का अनुरोध करें। ब्रह्मांड पर चर्चा तभी आगे बढ़ेगी जब सवाल जीवित रहेंगे।
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="/video/transcript.json"
              download
              className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              पूरा स्क्रिप्ट डाउनलोड करें
            </a>
            <a
              href="mailto:spacejigyasa@example.com"
              className="rounded-full border border-white/20 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              सहयोग के लिए संपर्क करें
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
