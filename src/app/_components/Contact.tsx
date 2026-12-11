const links = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/suzan-chandra-395312237/",
    external: true,
  },
  {
    label: "Portfolio",
    href: "https://devsuzan.netlify.app/",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:dev.suzanchandra@gmail.com",
    external: false,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">
          Contact
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-zinc-900">
          Get In Touch
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
          Feel free to reach out if you have a project in mind or just want to
          say hi.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-medium text-zinc-900 shadow-sm transition-colors hover:border-violet-600 hover:text-violet-700"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
