export default function Hero() {
  return (
    <section id="home" className="bg-green-700 text-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide">
          Toronto Landscaping Company
        </p>

        <h1 className="max-w-3xl text-5xl font-bold">
          Professional landscaping services for homes and businesses
        </h1>

        <p className="mt-6 max-w-2xl text-xl">
          Lawn care, garden design, interlocking, and seasonal maintenance across the GTA.
        </p>

        <button className="mt-8 rounded-lg bg-white px-6 py-3 font-semibold text-green-700">
          Get a Free Quote
        </button>
      </div>
    </section>
  );
}