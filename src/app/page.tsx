import Image from "next/image";
import DemoVideo from "@/components/DemoVideo";

const steps = [
  {
    title: "Add a source",
    text: "Paste a YouTube link. Files and web pages work too. Each one becomes a card on your board.",
    src: "/step-source.jpg",
    width: 720,
    height: 405,
    alt: "The Add YouTube Video window with a link pasted in.",
  },
  {
    title: "Connect it to a chat",
    text: "Drag a line from the card to the chat. That tells the AI what to read before it answers.",
    src: "/step-connect.jpg",
    width: 1440,
    height: 810,
    alt: "A video card joined to a Cortiq AI chat by a line.",
  },
  {
    title: "Ask for the script",
    text: "Get a summary first, then a timed script with an opening, a main segment and speaker lines.",
    src: "/step-script.jpg",
    width: 720,
    height: 405,
    alt: "A chat answer with a video summary and a two-minute script.",
  },
];

const builtWith = [
  ["Claude and Gemini", "read the source and write the draft"],
  ["Next.js", "runs the interface"],
  ["Node.js and MongoDB", "run the backend"],
  ["Vercel", "hosts both and streams the answers"],
];

export default function Home() {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Image src="/logo.png" alt="Cortiq" width={2000} height={887} priority className="h-12 w-auto" />
        <a href="https://www.rehanshakir.com" className="py-2 text-sm text-mist underline underline-offset-4 hover:text-white">
          By Rehan Shakir
        </a>
      </header>

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        <section className="pt-10 sm:pt-16">
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-6xl">
            Paste a link. Get a <span className="text-sky">video script.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            Cortiq AI reads a YouTube video, a file or a web page, then drafts a
            short-form script from it. Watch it at work, or open the app and
            look around.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="https://cortiq-app.vercel.app/signup"
              className="inline-block rounded-lg bg-sky px-5 py-3 font-semibold text-night hover:bg-white"
            >
              Open Cortiq
            </a>
            <a
              href="https://cortiq-landing-eta.vercel.app"
              className="py-2 text-mist underline underline-offset-4 hover:text-white"
            >
              See the product page
            </a>
          </div>
          <p className="mt-3 text-sm text-mist">Free to sign up, no card needed. Works best on a laptop.</p>
          <div className="mt-10">
            <DemoVideo />
          </div>
          <p className="mt-4 text-sm text-mist">
            Recorded in the real product, where Claude writes the answers.
          </p>
        </section>

        <section className="pt-24 sm:pt-32">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">From link to script</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
            {steps.map((step, i) => (
              <li key={step.title}>
                <Image
                  src={step.src}
                  alt={step.alt}
                  width={step.width}
                  height={step.height}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="aspect-video w-full rounded-xl border border-line object-cover"
                />
                <h3 className="mt-5 text-xl font-semibold">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-mist">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-8 pt-24 sm:pt-32 md:grid-cols-[1fr_1.4fr]">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What runs it</h2>
          <dl className="divide-y divide-line border-y border-line">
            {builtWith.map(([name, job]) => (
              <div key={name} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr]">
                <dt className="font-semibold">{name}</dt>
                <dd className="text-mist">{job}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="mx-auto mt-24 max-w-6xl px-5 pb-14 sm:mt-32 sm:px-8">
        <div className="rounded-xl bg-panel p-7 sm:p-10">
          <h2 className="text-2xl font-bold tracking-tight">Want something like this built?</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-mist">
            Cortiq AI is a personal project. I build AI and automation products.
          </p>
          <a
            href="https://www.rehanshakir.com"
            className="mt-6 inline-block rounded-lg bg-sky px-5 py-3 font-semibold text-night hover:bg-white"
          >
            See my other work
          </a>
        </div>
      </footer>
    </>
  );
}
