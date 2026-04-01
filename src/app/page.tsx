import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden flex flex-col">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
      />

      {/* Navigation */}
      <nav className="relative z-10 flex flex-row justify-between items-center px-8 py-6 max-w-7xl mx-auto w-full">
        {/* Logo */}
        <Link href="/" className="font-display text-3xl tracking-tight text-white hover:opacity-90 transition-opacity">
          Velorah<sup>&reg;</sup>
        </Link>

        {/* Links */}
        <div className="hidden md:flex gap-8 items-center text-sm">
          <Link href="/" className="text-white transition-colors duration-300">
            Home
          </Link>
          <Link href="/studio" className="text-muted-foreground hover:text-white transition-colors duration-300">
            Studio
          </Link>
          <Link href="/about" className="text-muted-foreground hover:text-white transition-colors duration-300">
            About
          </Link>
          <Link href="/journal" className="text-muted-foreground hover:text-white transition-colors duration-300">
            Journal
          </Link>
          <Link href="/reach-us" className="text-muted-foreground hover:text-white transition-colors duration-300">
            Reach Us
          </Link>
        </div>

        {/* Navbar CTA */}
        <button
          type="button"
          className="liquid-glass rounded-full px-6 py-2.5 text-sm text-white transition-transform duration-300 hover:scale-[1.03]"
        >
          Begin Journey
        </button>
      </nav>

      {/* Hero Content */}
      <section className="relative z-10 flex flex-col items-center justify-center flex-1 text-center px-6 pt-32 pb-40">
        <h1 className="animate-fade-rise text-5xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl font-normal text-white">
          Where <em className="not-italic text-muted-foreground">dreams</em> rise <em className="not-italic text-muted-foreground">through the silence.</em>
        </h1>
        
        <p className="animate-fade-rise-delay text-muted-foreground text-base sm:text-lg max-w-2xl mt-8 leading-relaxed">
          We&apos;re designing tools for deep thinkers, bold creators, and quiet rebels. Amid the chaos, we build digital spaces for sharp focus and inspired work.
        </p>

        <button
          type="button"
          className="animate-fade-rise-delay-2 liquid-glass rounded-full px-14 py-5 text-base text-white mt-12 transition-transform duration-300 hover:scale-[1.03]"
        >
          Begin Journey
        </button>
      </section>
    </main>
  );
}
