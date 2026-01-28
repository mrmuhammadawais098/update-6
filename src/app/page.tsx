import Image from "next/image";

export default function Page(): JSX.Element {
  return (
    <main className="min-h-screen bg-slate-100 dark:bg-slate-900 flex items-center justify-center px-4">
      <section className="max-w-4xl w-full bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden">
        <div className="md:flex items-center">
          
          {/* Profile Image */}
          <div className="md:w-1/3 flex justify-center p-8">
            <Image
              src="/abc.jpg"   // put image in public/abc.jpg
              alt="Awais Profile"
              width={200}
              height={200}
              className="rounded-full object-cover"
              priority
            />
          </div>

          {/* Content */}
          <div className="md:w-2/3 p-8 text-center md:text-left space-y-4">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
              Muhammad Awais
            </h1>

            <p className="text-sky-600 dark:text-sky-400 font-medium">
              Staff Engineer • AI & Web Expert
            </p>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              I build modern, scalable, and high-performance web applications
              using Next.js, TypeScript, and Tailwind CSS. Passionate about AI,
              clean architecture, and professional UI/UX.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-sky-600 text-white font-semibold hover:bg-sky-700 transition"
              >
                Contact Me
              </a>

              <a
                href="#projects"
                className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
              >
                View Projects
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
