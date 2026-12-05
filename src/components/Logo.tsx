/* eslint-disable @next/next/no-img-element */
/** Joyora logo: the 3D gold "J" emblem with the wordmark. */
export default function Logo({ tone = "light", size = "md" }: { tone?: "light" | "dark"; size?: "md" | "lg" }) {
  const em = size === "lg" ? "h-14" : "h-10";
  const wm = size === "lg" ? "h-9" : "h-6";
  return (
    <span className="inline-flex items-center gap-2.5">
      <img src="/brand/emblem-160.png" alt="" width={119} height={160} className={`${em} w-auto drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)]`} />
      <img
        src={tone === "light" ? "/brand/wordmark-light.png" : "/brand/wordmark-dark.png"}
        alt="Joyora"
        width={327}
        height={120}
        className={`${wm} w-auto`}
      />
    </span>
  );
}
