export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation */}
      <header className="flex items-center justify-between px-8 py-6 lg:px-16">
        <div className="flex items-center gap-2">
          <img src="/logo-black.png" alt="Zoniq" className="h-6 w-auto" />
        </div>
        <button className="rounded-md bg-black px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800">
          Get Started
        </button>
      </header>

      {/* Hero Section */}
      <section className="flex min-h-screen items-center justify-center bg-white py-8 lg:py-12">
        <div className="relative mx-auto w-[95%] overflow-hidden rounded-2xl">
          <img
            src="/hero-bg.png"
            alt="NYC Cityscape"
            className="h-[600px] w-full object-cover lg:h-[700px]"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full max-w-6xl px-8 text-center lg:px-16">
              <div className="mb-6 inline-block rounded-full border border-white/30 px-4 py-1.5 text-xs font-medium text-white" style={{ lineHeight: 'calc(1em + 3px)' }}>
                • NYC ZONING EXPLAINED
              </div>
              <h1 className="mb-10 text-5xl font-bold text-white lg:text-6xl" style={{ lineHeight: 'calc(1em - 1px)' }}>
                Find out what you can build on your NYC property
              </h1>
              <div className="mx-auto max-w-2xl">
                <div className="flex items-center rounded-lg bg-white shadow-lg px-4">
                  <svg
                    className="h-5 w-5 flex-shrink-0 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="Enter your property address"
                    className="flex-1 border-0 bg-transparent px-3 py-8 text-gray-900 placeholder-gray-400 focus:outline-none"
                  />
                  <button className="rounded-lg bg-black px-8 py-4 font-medium text-white transition-colors hover:bg-gray-800">
                    Search
                  </button>
                </div>
                <p className="mt-4 text-sm text-white/80">
                  Search only supported for NYC property addresses. Required to enter
                  a lot, block, or property address.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Zoniq Section */}
      <section className="bg-white py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-8 lg:px-16">
          <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="mb-4 inline-block rounded-full border border-black/20 px-4 py-1.5 text-xs font-medium text-black" style={{ lineHeight: 'calc(1em + 3px)' }}>
                • WHY CHOOSE ZONIQ
              </div>
              <h2 className="text-4xl font-bold text-black lg:text-5xl" style={{ lineHeight: 'calc(1em - 1px)' }}>
                Built for Every NYC Property
              </h2>
            </div>
            <div className="flex items-center">
              <p className="text-lg leading-relaxed text-gray-600">
                Get instant answers about building height, size limits, and zoning
                rules. No zoning expertise needed.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-black p-8">
              <div className="text-4xl font-bold text-white">850k+</div>
              <div className="mt-2 text-lg text-white/80">NYC Lots</div>
            </div>
            <div className="rounded-xl border border-gray-200 p-8" style={{ backgroundColor: 'rgba(10, 10, 10, 0.05)' }}>
              <div className="text-4xl font-bold text-black">R1-M3</div>
              <div className="mt-2 text-lg text-gray-600">Full Coverage</div>
            </div>
            <div className="rounded-xl border border-gray-200 p-8" style={{ backgroundColor: 'rgba(10, 10, 10, 0.05)' }}>
              <div className="text-4xl font-bold text-black">&lt;2s</div>
              <div className="mt-2 text-lg text-gray-600">Response Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-white py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative min-h-[500px] overflow-hidden rounded-2xl bg-gray-200">
              <img
                src="/chrysler-building.png"
                alt="Chrysler Building"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div>
              <div className="mb-4 inline-block rounded-full border border-black/20 px-4 py-1.5 text-xs font-medium text-black" style={{ lineHeight: 'calc(1em + 3px)' }}>
                • SIMPLE PROCESS
              </div>
              <h2 className="mb-4 text-4xl font-bold text-black lg:text-5xl" style={{ lineHeight: 'calc(1em - 1px)' }}>
                How it Works
              </h2>
              <p className="mb-12 text-lg text-gray-600">
                Three simple steps to understand your property&apos;s building
                potential.
              </p>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded bg-black">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold text-black" style={{ lineHeight: 'calc(1em - 1px)' }}>
                      Enter your address
                    </h3>
                    <p className="text-gray-600">
                      Type any NYC property address. We&apos;ll access up-to-date
                      zoning information from NYC&apos;s official databases.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded bg-black">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold text-black" style={{ lineHeight: 'calc(1em - 1px)' }}>
                      Ask questions
                    </h3>
                    <p className="text-gray-600">
                      Chat with our AI assistant about what you can build. Ask
                      about setbacks, height limits, and more.
                    </p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded bg-black">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold text-black" style={{ lineHeight: 'calc(1em - 1px)' }}>
                      Get report
                    </h3>
                    <p className="text-gray-600">
                      Download a comprehensive zoning report with all the details
                      you need to start building with confidence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Analysis Section */}
      <section className="py-20 lg:py-32" style={{ backgroundColor: 'rgba(10, 10, 10, 0.05)' }}>
        <div className="mx-auto max-w-7xl px-8 lg:px-16">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-block rounded-full border border-black/20 px-4 py-1.5 text-xs font-medium text-black" style={{ lineHeight: 'calc(1em + 3px)' }}>
              • COMPREHENSIVE ANALYSIS
            </div>
            <h2 className="mb-4 text-4xl font-bold text-black lg:text-5xl" style={{ lineHeight: 'calc(1em - 1px)' }}>
              What you&apos;ll learn about your property
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              We analyze NYC zoning rules and explain them in plain English
            </p>
          </div>
          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-8">
              <div className="mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded bg-black">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-black" style={{ lineHeight: 'calc(1em - 1px)' }}>
                Maximum building size
              </h3>
              <p className="text-gray-600">
                How many square feet you can build based on your lot size and
                zoning district
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-8">
              <div className="mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded bg-black">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-black" style={{ lineHeight: 'calc(1em - 1px)' }}>
                Height limits
              </h3>
              <p className="text-gray-600">
                Maximum building height and number of stories allowed on your lot
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-8">
              <div className="mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded bg-black">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-black" style={{ lineHeight: 'calc(1em - 1px)' }}>
                Allowed uses
              </h3>
              <p className="text-gray-600">
                Whether you can build residential, commercial, or mixed-use
                buildings
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-8">
              <div className="mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded bg-black">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-black" style={{ lineHeight: 'calc(1em - 1px)' }}>
                Setback requirements
              </h3>
              <p className="text-gray-600">
                Required distances from property lines, streets, and neighboring
                buildings
              </p>
            </div>
          </div>
          <p className="text-center text-gray-600">
            Plus: Parking requirements, lot coverage limits, yard requirements,
            and answers to any specific questions about your property.
          </p>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="flex items-center justify-center bg-white py-8 lg:py-12">
        <div className="relative mx-auto w-[95%] overflow-hidden rounded-2xl">
          <img
            src="/cta-bg.png"
            alt="NYC Cityscape"
            className="h-[400px] w-full object-cover lg:h-[500px]"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="mx-auto max-w-4xl px-8 text-center lg:px-16">
              <h2 className="mb-6 text-4xl font-bold text-white lg:text-5xl" style={{ lineHeight: 'calc(1em - 1px)' }}>
                Eliminate the guesswork in NYC development
              </h2>
              <p className="mb-10 text-sm text-white/70 lg:text-base">
                This is a simplified tool for informational purposes only. For
                complete accuracy and to ensure compliance with NYC zoning laws,
                please consult with a licensed professional.
              </p>
              <button className="rounded-lg bg-white px-8 py-4 font-medium text-black transition-colors hover:bg-gray-100">
                Get Instant Report
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-8 lg:px-16" style={{ backgroundColor: '#0A0A0A' }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo-white.png" alt="Zoniq" className="h-6 w-auto" />
          </div>
          <p className="text-sm text-white">
            © 2025 Zoniq. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
