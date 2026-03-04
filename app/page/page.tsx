export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-700 to-blue-900 text-white">

      <nav className="flex justify-between p-6 max-w-6xl mx-auto">
        <h1 className="text-xl font-bold">DemandIQ</h1>

        <div className="space-x-6">
          <a>Features</a>
          <a>How it Works</a>
          <a>Pricing</a>
          <a>For Suppliers</a>
        </div>

        <button className="bg-white text-blue-700 px-4 py-2 rounded">
          Get Started
        </button>
      </nav>

      <section className="text-center mt-32">

        <h1 className="text-5xl font-bold">
          The Future of B2B
          <span className="text-green-400"> Demand Intelligence</span>
        </h1>

        <p className="mt-6 text-lg max-w-2xl mx-auto">
          Connect buyers and suppliers through intelligent matching,
          competitive bidding and data-driven procurement decisions.
        </p>

        <div className="mt-10 space-x-4">
          <button className="bg-green-500 px-6 py-3 rounded">
            Start Free Trial
          </button>

          <button className="border px-6 py-3 rounded">
            Join as Supplier
          </button>
        </div>

      </section>

    </main>
  );
}