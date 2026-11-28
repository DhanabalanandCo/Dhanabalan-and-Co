import { ArrowButton } from "@/components/ArrowButton";
import { Reveal } from "@/components/Reveal";
import { closing } from "@/data/site";

/** Full-bleed closing banner: looping video, two-line headline and CTA. */
export function Closing() {
  return (
    <section className="relative flex h-screen w-full flex-col justify-end overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <video
          src={closing.video}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
          style={{ backgroundColor: "#0a0501" }}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{ background: "linear-gradient(#0000004d 0%, #00000080 100%)" }}
      />

      <div className="shell relative z-[3] flex flex-col items-start gap-8 pb-9">
        <Reveal className="flex flex-col">
          {closing.lines.map((line) => (
            <h2 key={line} className="t-h2" style={{ color: "#fbfbfb" }}>
              {line}
            </h2>
          ))}
        </Reveal>
        <ArrowButton href="/contact">{closing.cta}</ArrowButton>
      </div>
    </section>
  );
}
