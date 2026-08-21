import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      <video className="absolute inset-0 h-full w-full object-cover" src="/videos/hero.mp4" autoPlay loop muted playsInline />
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 text-center">
        <div className="flex flex-col items-center">
          <Image src="/images/logos/heelwa_heroes.png" alt="HEELWA" width={900} height={320} priority className="heelwa-logo-glow" />
          <p className="heelwa-subtitle-glow mt-4 text-xs uppercase text-white sm:text-sm">raya series 2026</p>
        </div>
      </div>
    </section>
  );
}
