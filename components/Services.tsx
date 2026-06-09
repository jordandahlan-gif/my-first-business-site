export default function Services() {
  return (
    <section id="services" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold">Our Services</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border p-6">
            <h3 className="text-xl font-semibold">Lawn Care</h3>
            <p className="mt-3 text-gray-600">
              Weekly mowing, trimming, cleanup, and maintenance.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h3 className="text-xl font-semibold">Garden Design</h3>
            <p className="mt-3 text-gray-600">
              Beautiful garden layouts, planting, and seasonal refreshes.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h3 className="text-xl font-semibold">Interlocking</h3>
            <p className="mt-3 text-gray-600">
              Walkways, patios, driveways, and stone repair services.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}