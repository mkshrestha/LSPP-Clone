export default function Newsletter() {
  return (
    <section className="py-16" style={{ backgroundColor: "#1a1f29" }}>
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Join our newsletter
            </h2>
            <p className="text-sm text-white/60 max-w-xs">
              Sign up to stay updated with the latest insights, news, and more.
            </p>
          </div>

          <form className="flex flex-col sm:flex-row gap-3" onSubmit={e => e.preventDefault()}>
            <input
              className="px-4 py-3 rounded-md text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
              style={{ backgroundColor: "#2a2f3a" }}
              placeholder="Your email address"
              type="email"
            />
            <button
              className="px-6 py-3 rounded-md font-bold text-white transition-standard"
              style={{ backgroundColor: "#3ecf6e" }}
              type="submit"
            >
              Subscribe
            </button>
          </form>

        </div>
      </div>
    </section>
  )
}