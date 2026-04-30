export default function VyzionixWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* NAV */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-white/10">
        <h1 className="text-xl tracking-[0.3em] font-light">VYZIONIX</h1>
        <nav className="space-x-6 text-sm text-white/70">
          <a href="#collection" className="hover:text-white">Collection</a>
          <a href="#custom" className="hover:text-white">Customize</a>
          <a href="#about" className="hover:text-white">About</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28">
        <h2 className="text-5xl md:text-7xl font-light tracking-wide">
          Vision that adapts.
        </h2>
        <p className="mt-6 text-white/70 max-w-xl">
          VYZIONIX is a luxury eyewear brand with customizable angular frames and smart lenses that automatically adjust to light.
        </p>
        <button className="mt-10 px-8 py-3 border border-white/40 hover:bg-white hover:text-black transition">
          Explore Collection
        </button>
      </section>

      {/* FEATURES */}
      <section className="grid md:grid-cols-3 gap-10 px-10 py-20 border-t border-white/10">
        <div>
          <h3 className="text-xl mb-2">Adaptive Lenses</h3>
          <p className="text-white/60 text-sm">
            Automatically adjusts tint based on lighting conditions for optimal clarity.
          </p>
        </div>
        <div>
          <h3 className="text-xl mb-2">Custom Frames</h3>
          <p className="text-white/60 text-sm">
            Sharp, non-circular designs tailored to your personal style.
          </p>
        </div>
        <div>
          <h3 className="text-xl mb-2">Luxury Build</h3>
          <p className="text-white/60 text-sm">
            Lightweight, durable materials designed for premium comfort.
          </p>
        </div>
      </section>

      {/* COLLECTION */}
      <section id="collection" className="px-10 py-24 border-t border-white/10">
        <h2 className="text-3xl mb-10 tracking-wide">Collection</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "VX-01 Edge", desc: "Minimal sharp frame" },
            { name: "VX-Nova", desc: "Futuristic bold design" },
            { name: "VX-Shadow", desc: "Dark adaptive luxury" },
          ].map((item) => (
            <div key={item.name} className="border border-white/10 p-6 hover:border-white/40 transition">
              <div className="h-32 bg-white/5 mb-4" />
              <h3 className="text-lg">{item.name}</h3>
              <p className="text-white/60 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CUSTOMIZER */}
      <section id="custom" className="px-10 py-24 border-t border-white/10">
        <h2 className="text-3xl mb-6">Customize Your Vision</h2>
        <p className="text-white/60 mb-8 max-w-xl">
          Choose your frame style, lens tint, and finish. (Demo interface)
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 border border-white/10">
            <h3 className="mb-3">Frame Style</h3>
            <select className="w-full bg-black border border-white/20 p-2">
              <option>VX Edge</option>
              <option>VX Sharp</option>
              <option>VX Aero</option>
            </select>
          </div>

          <div className="p-6 border border-white/10">
            <h3 className="mb-3">Lens Tint</h3>
            <select className="w-full bg-black border border-white/20 p-2">
              <option>Adaptive Dark</option>
              <option>Ice Blue</option>
              <option>Smoky Gray</option>
            </select>
          </div>

          <div className="p-6 border border-white/10">
            <h3 className="mb-3">Finish</h3>
            <select className="w-full bg-black border border-white/20 p-2">
              <option>Matte Black</option>
              <option>Gloss Carbon</option>
              <option>Metallic Silver</option>
            </select>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-10 py-24 border-t border-white/10 text-center">
        <h2 className="text-3xl mb-6">About VYZIONIX</h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          VYZIONIX redefines eyewear by merging luxury fashion with adaptive optical technology. Built for individuality, designed for every light.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="px-10 py-10 border-t border-white/10 text-center text-white/40 text-sm">
        © {new Date().getFullYear()} VYZIONIX. All rights reserved.
      </footer>
    </div>
  );
}
