export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h1 className="text-5xl font-bold text-gray-900">
          Hi, I&apos;m LiangJie Cheng
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-600">
          I am an Information Technology student interested in cybersecurity,
          cloud security, networking, and software development.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="rounded-lg bg-black px-6 py-3 font-medium text-white">
            View My Projects
          </button>

          <button className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-900">
            Contact Me
          </button>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Cybersecurity</h2>

            <p className="mt-3 text-gray-600">
              Learning network security, digital forensics, and security
              testing.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Cloud</h2>

            <p className="mt-3 text-gray-600">
              Building experience with AWS, cloud infrastructure, and cloud
              security.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Development</h2>

            <p className="mt-3 text-gray-600">
              Creating applications using Python, Java, PHP, React, and
              Next.js.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}