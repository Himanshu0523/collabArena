import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, BriefcaseBusiness, Building2, Cookie, FileText, Github, Mail, ShieldCheck } from "lucide-react";

const pages = {
  "/about": {
    eyebrow: "About CodeCollab Arena", title: "A better place to practise, compete, and grow.", intro: "CodeCollab Arena is a developer-focused space for structured coding practice and real-time competition.", icon: Building2,
    sections: [
      ["Our purpose", "Make deliberate practice easier to access. The platform brings coding challenges, a focused editor, and competitive sessions into one workspace."],
      ["How it works", "Choose a problem, work through the solution, and use the outcome to decide what to practise next. Where available, live battles add the pressure and feedback of solving alongside another developer."],
      ["Our principles", "Useful over noisy. Fair competition. Clear feedback. Respect for the people and code that make the developer community valuable."]
    ]
  },
  "/blog": {
    eyebrow: "The CodeCollab journal", title: "Ideas for developers who keep building.", intro: "Product notes, practical engineering write-ups, and learning resources belong here.", icon: BookOpen,
    sections: [
      ["What you'll find", "Technical explainers, problem-solving approaches, platform updates, and lessons from building collaborative developer tools."],
      ["Publishing status", "There are no published articles in this section yet. Check back as the editorial library grows."],
      ["Suggest a topic", "Have a topic worth exploring? Open a discussion in the project repository and describe the question or engineering challenge."]
    ]
  },
  "/careers": {
    eyebrow: "Careers", title: "Help shape how developers learn together.", intro: "We value thoughtful engineering, clear communication, and products that solve real developer problems.", icon: BriefcaseBusiness,
    sections: [
      ["Open positions", "No verified job listings are currently published on this page. We will list a role here only when its scope and application process are confirmed."],
      ["What we value", "Ownership, curiosity, accessible product design, reliable systems, and respectful collaboration."],
      ["Stay connected", "Follow the repository for project updates. A public repository contribution is not an employment application."]
    ]
  },
  "/contact": {
    eyebrow: "Contact", title: "Let's talk about the product.", intro: "For questions, bug reports, and product feedback, use the project's public discussion and issue tracker.", icon: Mail,
    sections: [
      ["Report a bug", "Include the page or workflow, the steps to reproduce the issue, expected behaviour, actual behaviour, and any relevant non-sensitive error output."],
      ["Share product feedback", "Describe the user problem and the improvement you have in mind. Specific examples help us understand the request."],
      ["Security concerns", "Do not publish credentials, access tokens, personal data, or exploit details in a public issue. Use a private security-reporting channel if one is configured for the repository."]
    ]
  },
  "/privacy-policy": {
    eyebrow: "Legal · Privacy", title: "Privacy Policy", intro: "This page is a product-facing privacy notice template. Before public production use, the operator must verify it against the deployed services, database, analytics, logging, and retention settings.", icon: ShieldCheck,
    sections: [
      ["Information you provide", "An account-based coding platform may process details such as username, email address, authentication credentials in protected form, profile information, code submissions, and messages you choose to send."],
      ["Technical information", "The deployed service may generate operational records such as IP address, device and browser details, request logs, security events, and session metadata. The operator should document the exact fields collected."],
      ["How information is used", "Information should be used only to operate accounts, deliver coding and collaboration features, protect platform security, troubleshoot failures, and meet applicable legal obligations."],
      ["Sharing and service providers", "Information may be processed by infrastructure or service providers required to run the application. The operator must identify those providers and confirm their contractual and security practices before publishing this notice."],
      ["Retention and your choices", "Retention periods, account deletion procedures, and applicable access or correction rights must be confirmed by the operator for the production deployment. Contact the operator through the repository for questions; do not post private account information publicly."]
    ]
  },
  "/terms-of-service": {
    eyebrow: "Legal · Terms", title: "Terms of Service", intro: "These draft terms describe expected use of CodeCollab Arena. The operator should review them for the applicable jurisdiction before production publication.", icon: FileText,
    sections: [
      ["Using the service", "Use the platform lawfully and provide accurate account information. You are responsible for activity carried out through your account and for keeping your sign-in credentials secure."],
      ["Fair play and acceptable use", "Do not disrupt the service, interfere with other users, attempt unauthorized access, abuse matchmaking, submit malicious content, or use the platform to harass or deceive others."],
      ["Your content", "You retain rights to code and other content you create, subject to any licences you separately grant. You must have the rights needed to submit or share content and must not violate another person's rights."],
      ["Availability and changes", "Features may change as the project develops. The operator should communicate material service changes and maintain appropriate backups and security controls."],
      ["Suspension and termination", "Access may be restricted where reasonably necessary to protect users, the service, or comply with law. The operator should provide a fair review process where appropriate."],
      ["Contact and governing law", "Questions about these terms should be directed to the operator. Governing law, liability limitations, dispute resolution, and effective date must be completed by the operator before this draft is treated as binding."]
    ]
  },
  "/cookie-policy": {
    eyebrow: "Legal · Cookies", title: "Cookie Policy", intro: "This notice explains browser storage at a high level. Confirm the application's actual cookie and local-storage behaviour before publishing it as a final policy.", icon: Cookie,
    sections: [
      ["What browser storage does", "Cookies and similar technologies can keep a session active, remember preferences, and support security. Browser local storage may also be used by an application to retain settings or client-side state."],
      ["Essential storage", "Storage that is necessary for sign-in, security, or core application functions may be required for the service to work. The exact names, purposes, and lifetimes must be documented from the deployed application."],
      ["Optional analytics", "Do not enable analytics or advertising storage without documenting the provider, purpose, retention, and any consent required by applicable law. This notice does not claim that optional tracking is currently enabled."],
      ["Managing preferences", "You can review and clear site data through your browser settings. Clearing essential session data may sign you out or reset preferences."]
    ]
  }
};

export default function CompanyLegalPage() {
  const { pathname } = useLocation();
  const page = pages[pathname] || pages["/about"];
  const Icon = page.icon;
  const isLegal = pathname === "/privacy-policy" || pathname === "/terms-of-service" || pathname === "/cookie-policy";

  return (
    <main className="relative min-h-[75vh] overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pt-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-violet-600/[0.09] blur-[120px]" />
      <div className="app-container relative max-w-5xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"><ArrowLeft size={15}/> Back to home</Link>
        <header className="mt-12 max-w-3xl">
          <span className="eyebrow"><Icon size={14}/> {page.eyebrow}</span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-[-.04em] text-white sm:text-5xl">{page.title}</h1>
          <p className="mt-5 text-base leading-8 text-slate-400">{page.intro}</p>
          {isLegal && <p className="mt-5 inline-flex rounded-lg border border-amber-300/15 bg-amber-300/[0.06] px-3 py-2 text-xs leading-5 text-amber-200/80">Draft notice — verify the live application's data practices and obtain legal review before production use.</p>}
        </header>
        <div className="mt-12 grid gap-4">
          {page.sections.map(([title, copy], index) => (
            <section key={title} className="surface-card p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-300/15 bg-violet-300/[0.07] text-xs font-bold text-violet-200">{String(index + 1).padStart(2, "0")}</span>
                <div><h2 className="text-lg font-semibold text-white">{title}</h2><p className="mt-2 text-sm leading-7 text-slate-400">{copy}</p></div>
              </div>
            </section>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="font-semibold text-white">Need help or want to contribute?</p><p className="mt-1 text-sm text-slate-400">Visit the project repository to report an issue or share feedback.</p></div>
          <a href="https://github.com/Himanshu0523/collabArena" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">GitHub repository <Github size={15}/><ArrowRight size={14}/></a>
        </div>
      </div>
    </main>
  );
}
