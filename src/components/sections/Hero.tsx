export default function Hero() {
  return (
    <section className="py-16 md:py-24 bg-surface">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left: Logo + Text */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <img
              src="/images/hero/LSPP_logo.png"
              alt="Leapfrog Student Partnership Program Logo"
              className="h-12 w-auto"
            />
            <div className="leading-tight">
              <p className="font-semibold text-sm text-on-surface">Leapfrog</p>
              <p className="text-sm text-on-surface-variant">Student Partnership</p>
              <p className="text-sm text-on-surface-variant">Program</p>
            </div>
          </div>

          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg mb-6 leading-tight">
            Learn, Lead <span className="text-primary italic">and Grow</span>
          </h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl">
            A unique opportunity for university students to bridge the gap between academic learning and professional excellence. Join a vibrant community of innovators and future leaders.
          </p>
        </div>

        {/* Right: Hero Image */}
        <div>
          <img
            src="/images/hero/hero.jpg"
            alt="LSPP students at an event"
            className="rounded-2xl w-full object-cover aspect-[16/9]"
          />
        </div>

      </div>
    </section>
  )
}