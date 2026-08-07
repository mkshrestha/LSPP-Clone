export default function Careers() {
  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{ backgroundColor: "#e3f8ec" }}
    >
      <div className="relative max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col items-center text-center gap-3">
        <h2
          className="font-headline-lg text-4xl md:text-5xl font-extrabold"
          style={{ color: "#34d17a" }}
        >
          Looking for a career at Leapfrog?
        </h2>
        <p
          className="text-lg font-medium mb-6"
          style={{ color: "#1e2a78" }}
        >
          See all the available positions we have currently opened.
        </p>

        <a
          href="#"
          className="group relative w-16 h-16 flex items-center justify-center"
        >
          {/* Animated rings, only appear/expand on hover */}
          <span
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-[3] transition-all duration-700 ease-out"
            style={{ border: "1px dashed #34d17a" }}
          />
          <span
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-[5.5] transition-all duration-700 ease-out delay-100"
            style={{ border: "1px dashed #34d17a" }}
          />
          <span
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-[8] transition-all duration-700 ease-out delay-200"
            style={{ border: "1px dashed #34d17a" }}
          />

          {/* Button circle */}
          <span
            className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundColor: "#34d17a" }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-black"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  )
}