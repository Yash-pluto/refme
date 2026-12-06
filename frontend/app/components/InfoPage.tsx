import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  CircleHelp,
  Code2,
  Compass,
  FileText,
  GraduationCap,
  HeartHandshake,
  Megaphone,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Video,
  type LucideIcon,
} from "lucide-react";
import Footer from "./Footer";
import SiteHeader from "./SiteHeader";

export type InfoPageId =
  | "updates"
  | "roadmaps"
  | "tutorials"
  | "resources"
  | "stories"
  | "docs"
  | "philosophy"
  | "company"
  | "about"
  | "careers"
  | "security"
  | "terms"
  | "privacy";

type RouteLink = { label: string; href: string };
type Card = {
  title: string;
  description: string;
  href?: string;
  action?: string;
  icon: LucideIcon;
};
type Section = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};
type Pathway = {
  title: string;
  description: string;
  topics: RouteLink[];
};
type PageContent = {
  group: string;
  title: string;
  description: string;
  cards?: Card[];
  sections?: Section[];
  pathways?: Pathway[];
  notice?: string;
  cta?: { title: string; description: string; label: string; href: string };
};

const repoUrl = "https://github.com/yash-pluto/refme";
const maintainerUrl = "https://github.com/yash-pluto";
const pages: Record<InfoPageId, PageContent> = {
  updates: {
    group: "Product",
    title: "What’s new at RefMe",
    description:
      "A clear view of what the project offers today and where to follow its ongoing development. We don’t publish invented release notes or dates.",
    cards: [
      {
        title: "Reference library",
        description: "Browse concise guides across languages, web development, infrastructure, and AI.",
        href: "/",
        action: "Explore topics",
        icon: BookOpen,
      },
      {
        title: "Find topics quickly",
        description: "Use the homepage search to jump from a question to a relevant reference.",
        href: "/#ecosystem",
        action: "Browse the library",
        icon: Compass,
      },
      {
        title: "Built in the open",
        description: "Review source changes and the project’s current status in its public repository.",
        href: `${repoUrl}/commits/main`,
        action: "View repository history",
        icon: Code2,
      },
    ],
    sections: [
      {
        title: "Release notes",
        paragraphs: [
          "RefMe does not yet maintain a formal, dated changelog. For the most accurate history, see the repository commits and releases on GitHub.",
        ],
      },
    ],
    cta: {
      title: "Help shape the next update",
      description: "Issues and contributions are welcome in the public repository.",
      label: "Visit RefMe on GitHub",
      href: repoUrl,
    },
  },
  roadmaps: {
    group: "Product",
    title: "Choose a practical learning path",
    description:
      "Follow a suggested order through existing RefMe references. These paths are flexible topic sequences, not a course, credential, or progress tracker.",
    pathways: [
      {
        title: "Frontend foundations",
        description: "Move from browser fundamentals to component-driven applications.",
        topics: [
          { label: "HTML", href: "/html" },
          { label: "CSS", href: "/css" },
          { label: "JavaScript", href: "/javascript" },
          { label: "TypeScript", href: "/typescript" },
          { label: "React", href: "/react" },
          { label: "Next.js", href: "/nextjs" },
        ],
      },
      {
        title: "Backend and delivery",
        description: "Build a foundation in services, data, and deployment.",
        topics: [
          { label: "JavaScript", href: "/javascript" },
          { label: "Node.js", href: "/nodejs" },
          { label: "APIs", href: "/apis" },
          { label: "Databases", href: "/databases" },
          { label: "Docker", href: "/docker" },
          { label: "Deployment", href: "/deployment" },
        ],
      },
      {
        title: "AI and retrieval",
        description: "Explore data foundations, language models, and evaluation.",
        topics: [
          { label: "Python", href: "/python" },
          { label: "Data Science", href: "/data-science" },
          { label: "Machine Learning", href: "/ml" },
          { label: "LLMs", href: "/llms" },
          { label: "RAG", href: "/rag" },
          { label: "Model Evaluation", href: "/model-evaluation" },
        ],
      },
    ],
    sections: [
      {
        title: "Make each path your own",
        paragraphs: [
          "Start with the topics you need, skip what you already know, and use each guide as a quick reference while you build. The paths are suggestions rather than prerequisites.",
        ],
      },
    ],
  },
  tutorials: {
    group: "Product",
    title: "Video tutorials",
    description:
      "RefMe currently focuses on written, searchable reference material. There isn’t an official video library published yet.",
    notice: "No video catalogue is available at this time.",
    cards: [
      {
        title: "Read a topic guide",
        description: "Find concise explanations and practical syntax references in the topic library.",
        href: "/",
        action: "Explore topics",
        icon: BookOpen,
      },
      {
        title: "Use the documentation",
        description: "Learn how the reference library, search, and contribution flow work.",
        href: "/docs",
        action: "Open product docs",
        icon: FileText,
      },
      {
        title: "Contribute a tutorial",
        description: "If you’d like to help create a video resource, start a discussion with the maintainers.",
        href: `${repoUrl}/issues`,
        action: "Visit GitHub",
        icon: Video,
      },
    ],
  },
  resources: {
    group: "Resources",
    title: "Resources for your next build",
    description:
      "Browse the guides, learning paths, and project information that make up the RefMe resource library.",
    cards: [
      {
        title: "Product documentation",
        description: "Get oriented, use the topic library, and learn how to contribute.",
        href: "/docs",
        action: "Read the docs",
        icon: FileText,
      },
      {
        title: "Learning roadmaps",
        description: "Follow suggested sequences through related reference topics.",
        href: "/roadmaps",
        action: "Explore roadmaps",
        icon: Compass,
      },
      {
        title: "Product updates",
        description: "See what RefMe currently offers and where to follow project changes.",
        href: "/updates",
        action: "View updates",
        icon: Megaphone,
      },
      {
        title: "Project philosophy",
        description: "Read the principles behind RefMe’s concise, open reference format.",
        href: "/philosophy",
        action: "Read the philosophy",
        icon: Sparkles,
      },
      {
        title: "Customer stories",
        description: "Learn about the status of community stories and how to share your experience.",
        href: "/stories",
        action: "View stories",
        icon: UsersRound,
      },
      {
        title: "Open-source repository",
        description: "Browse the source code, issues, and contribution history.",
        href: repoUrl,
        action: "Open GitHub",
        icon: Code2,
      },
    ],
  },
  stories: {
    group: "Resources",
    title: "Community stories",
    description:
      "We don’t have verified customer stories to publish yet, and won’t invent testimonials or results.",
    notice: "No customer stories have been published yet.",
    sections: [
      {
        title: "Share how you use RefMe",
        paragraphs: [
          "If RefMe has become part of your learning or development workflow, we’d be glad to hear about it. A short, specific story helps other developers understand where a quick reference is useful.",
        ],
      },
    ],
    cta: {
      title: "Start a conversation",
      description: "Share feedback or propose a community story through the public project repository.",
      label: "Visit RefMe on GitHub",
      href: repoUrl,
    },
  },
  docs: {
    group: "Resources",
    title: "Product documentation",
    description:
      "A practical guide to browsing RefMe, finding a reference, and contributing improvements to the open-source project.",
    cards: [
      {
        title: "Browse the topic library",
        description: "Use the homepage directory to explore reference pages by subject.",
        href: "/",
        action: "Browse topics",
        icon: BookOpen,
      },
      {
        title: "Search for a topic",
        description: "Open search from the homepage with the search control or Ctrl/⌘ K.",
        href: "/#ecosystem",
        action: "Open the library",
        icon: Compass,
      },
      {
        title: "Use code examples",
        description: "Topic pages include syntax examples and code blocks where relevant.",
        href: "/javascript",
        action: "View an example",
        icon: FileText,
      },
    ],
    sections: [
      {
        title: "Theme and preferences",
        paragraphs: [
          "Use the theme control in the site header to switch between light and dark appearance. The selected theme is saved in this browser.",
        ],
      },
      {
        title: "Contribute to the project",
        paragraphs: [
          "RefMe is maintained in a public GitHub repository. You can review the code, report an issue, or propose an improvement there.",
        ],
      },
    ],
    cta: {
      title: "Help improve a reference",
      description: "Contributions to topic coverage, clarity, and accessibility are welcome.",
      label: "Open the repository",
      href: repoUrl,
    },
  },
  philosophy: {
    group: "Resources",
    title: "A reference should get out of your way",
    description:
      "RefMe is built around a simple idea: the right explanation or syntax example should be easy to find, understand, and verify.",
    cards: [
      {
        title: "Clarity over clutter",
        description: "Keep pages structured and focused so readers can find the important details quickly.",
        icon: Sparkles,
      },
      {
        title: "Useful in context",
        description: "Pair explanations with practical examples that are easy to scan while working.",
        icon: BookOpen,
      },
      {
        title: "Open by default",
        description: "Keep the project and its improvement process visible in a public repository.",
        href: repoUrl,
        action: "View the source",
        icon: Code2,
      },
    ],
    sections: [
      {
        title: "Honest about what’s here",
        paragraphs: [
          "A quick reference is a starting point, not a substitute for official documentation or careful review. RefMe aims to be useful and readable while making it easy to check primary sources for high-stakes decisions.",
        ],
      },
    ],
  },
  company: {
    group: "Company",
    title: "An independent project, built in the open",
    description:
      "RefMe is an open-source developer reference project maintained by Yash Vardhan. This page describes the project, not a separate company or commercial service.",
    cards: [
      {
        title: "Public source",
        description: "Explore the project code, issues, and contribution history on GitHub.",
        href: repoUrl,
        action: "Open the repository",
        icon: Code2,
      },
      {
        title: "Project maintainer",
        description: "Learn more about Yash Vardhan, the lead maintainer of RefMe.",
        href: "/about",
        action: "About the maintainer",
        icon: UsersRound,
      },
      {
        title: "Contribute",
        description: "Help improve the reference library, site experience, and documentation.",
        href: `${repoUrl}/issues`,
        action: "Explore project issues",
        icon: HeartHandshake,
      },
    ],
  },
  about: {
    group: "Company",
    title: "About the maintainer",
    description:
      "RefMe is led by Yash Vardhan, known as Yash-Pluto. The project brings together concise technical references for developers and learners.",
    cards: [
      {
        title: "Portfolio",
        description: "Explore the maintainer’s work and projects.",
        href: "https://yash-pluto.vercel.app/",
        action: "Visit portfolio",
        icon: BriefcaseBusiness,
      },
      {
        title: "GitHub",
        description: "Follow the maintainer and browse the RefMe repository.",
        href: maintainerUrl,
        action: "View GitHub profile",
        icon: Code2,
      },
      {
        title: "LinkedIn",
        description: "Connect with Yash Vardhan professionally.",
        href: "https://linkedin.com/in/vardhan-yash3105",
        action: "Visit LinkedIn",
        icon: UsersRound,
      },
    ],
    sections: [
      {
        title: "Why RefMe exists",
        paragraphs: [
          "RefMe grew from the everyday need to look up syntax, commands, and technical concepts without digging through a long trail of browser tabs. The project focuses on making those references easy to scan and contribute to.",
        ],
      },
    ],
  },
  careers: {
    group: "Company",
    title: "Build with the community",
    description:
      "RefMe is an open-source project. There are no formal job openings listed here at this time, but contributors can help improve the project.",
    notice: "No paid positions are currently advertised.",
    cards: [
      {
        title: "Improve a topic",
        description: "Clarify an explanation, correct a typo, or suggest missing reference material.",
        href: `${repoUrl}/issues`,
        action: "Browse open issues",
        icon: BookOpen,
      },
      {
        title: "Help with the website",
        description: "Contribute to the user experience, accessibility, or frontend implementation.",
        href: repoUrl,
        action: "View the repository",
        icon: Sparkles,
      },
      {
        title: "Propose an idea",
        description: "Discuss a useful topic, feature, or contribution before you start work.",
        href: `${repoUrl}/issues`,
        action: "Open an issue",
        icon: HeartHandshake,
      },
    ],
  },
  security: {
    group: "Trust",
    title: "Report a security concern",
    description:
      "We appreciate responsible reports that help protect RefMe users and contributors. RefMe is an open-source project maintained by an individual, not a dedicated security team.",
    cards: [
      {
        title: "Private vulnerability reporting",
        description: "Check the repository’s Security page to see whether GitHub private reporting is enabled.",
        href: `${repoUrl}/security`,
        action: "Open repository security",
        icon: ShieldCheck,
      },
      {
        title: "Project maintainer",
        description: "If private reporting is unavailable, contact the maintainer before sharing sensitive details.",
        href: maintainerUrl,
        action: "Open maintainer profile",
        icon: UsersRound,
      },
    ],
    sections: [
      {
        title: "How to report",
        paragraphs: [
          "If GitHub private vulnerability reporting is enabled for the repository, use it to submit a sensitive report. Otherwise, contact the maintainer through their GitHub profile and ask for a private channel before sharing technical details.",
          "Please avoid posting exploit details, credentials, or personal data in a public issue. Include the affected page or component, steps to reproduce, and a concise description of the potential impact.",
        ],
      },
      {
        title: "Scope and expectations",
        bullets: [
          "Reports should concern the RefMe website or the code in its public repository.",
          "Please allow reasonable time for review before public disclosure; no response or remediation timeframe is guaranteed.",
          "There is no published bug bounty program.",
        ],
      },
    ],
    cta: {
      title: "Open-source security reference",
      description: "For learning material about application security, see the security topic guide.",
      label: "Read the security guide",
      href: "/security-basics",
    },
  },
  terms: {
    group: "Legal",
    title: "Terms of use",
    description:
      "These terms describe the basic conditions for using the RefMe website and its reference material.",
    sections: [
      {
        title: "Using the site",
        paragraphs: [
          "You may use RefMe for lawful personal, educational, and professional reference. Do not misuse the site, interfere with its operation, or use its material to violate another person’s rights.",
        ],
      },
      {
        title: "Reference material",
        paragraphs: [
          "Technical content is provided for general information and may be incomplete, outdated, or unsuitable for a particular environment. Verify important details against authoritative sources and test code before using it, especially in security-sensitive or production systems.",
        ],
      },
      {
        title: "Code and third-party services",
        paragraphs: [
          "The project source code is distributed under the MIT License in the repository. That license applies according to its terms; it does not change the terms or licenses of third-party websites and services linked from RefMe.",
        ],
      },
      {
        title: "Availability and liability",
        paragraphs: [
          "The site and its content are provided on an “as is” and “as available” basis, without guarantees that they will be uninterrupted, error-free, or fit for a particular purpose. To the extent allowed by applicable law, the project maintainers are not liable for losses arising from reliance on the material or inability to use the site.",
        ],
      },
    ],
    notice:
      "This plain-language page is general information, not legal advice. The repository’s MIT License governs use of the source code.",
  },
  privacy: {
    group: "Legal",
    title: "Privacy policy",
    description:
      "This page describes browser storage and external requests made by the current RefMe website implementation.",
    sections: [
      {
        title: "No account is required",
        paragraphs: [
          "The current site does not provide account registration or contact forms. The application code does not include an analytics SDK.",
        ],
      },
      {
        title: "Information stored in your browser",
        bullets: [
          "The theme preference is saved in local storage under “refme-theme”.",
          "The homepage caches public GitHub repository statistics under “refme-github-stats-cache” for up to 10 hours.",
        ],
      },
      {
        title: "Requests to GitHub",
        paragraphs: [
          "The homepage requests public repository, issue, pull request, and contributor information from the GitHub API. Contributor avatars and links are also served by GitHub. These requests are made by your browser and are subject to GitHub’s privacy policy and terms.",
        ],
      },
      {
        title: "Hosting and your choices",
        paragraphs: [
          "The site is deployed using a third-party hosting provider. That provider may process connection data under its own policies. You can clear RefMe’s local storage entries in your browser settings; blocking GitHub requests may prevent live repository statistics and avatars from loading.",
        ],
      },
      {
        title: "Changes and questions",
        paragraphs: [
          "This policy reflects the current website code and may change as the site evolves. For a privacy question, contact the project maintainer through GitHub.",
        ],
      },
    ],
    notice:
      "Last reviewed: December 2026. This page describes the current implementation and is not legal advice.",
  },
};

export function getInfoPageMetadata(page: InfoPageId): Metadata {
  const content = pages[page];
  const canonical = `https://refmev1.vercel.app/${page}`;
  return {
    title: `${content.title} | RefMe`,
    description: content.description,
    alternates: { canonical },
    openGraph: {
      title: `${content.title} | RefMe`,
      description: content.description,
      type: "website",
      url: canonical,
    },
  };
}

function isExternal(href: string) {
  return href.startsWith("https://");
}

function ActionLink({ href, children }: { href: string; children: ReactNode }) {
  const className =
    "inline-flex items-center gap-2 text-sm font-bold text-[#6f45d6] transition-colors hover:text-black dark:text-[#C699FF] dark:hover:text-white";
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
        <ArrowRight size={15} />
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
      <ArrowRight size={15} />
    </Link>
  );
}

export default function InfoPage({ page }: { page: InfoPageId }) {
  const content = pages[page];
  const sectionName = content.group;

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-zinc-950 dark:bg-[#050505] dark:text-zinc-100">
      <SiteHeader />
      <main className="flex-1 border-b border-[#E5E5E5] dark:border-[#333]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-6 md:py-16 lg:px-8 lg:py-20">
          <div className="mb-10 flex items-center gap-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            <Link href="/" className="transition-colors hover:text-zinc-900 dark:hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <span>{sectionName}</span>
          </div>

          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#6f45d6] dark:text-[#C699FF]">
              RefMe / {sectionName}
            </p>
            <h1 className="mb-5 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {content.title}
            </h1>
            <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {content.description}
            </p>
          </div>

          {content.notice && (
            <div className="mb-10 flex max-w-4xl items-start gap-3 rounded-2xl border border-[#E5E5E5] bg-zinc-50 p-5 text-sm leading-relaxed text-zinc-600 dark:border-[#333] dark:bg-[#111] dark:text-zinc-300">
              <CircleHelp className="mt-0.5 shrink-0 text-[#6f45d6] dark:text-[#C699FF]" size={18} />
              <p>{content.notice}</p>
            </div>
          )}

          {content.cards && (
            <div className="mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {content.cards.map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.title}
                    className="flex min-h-52 flex-col rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-sm transition-colors hover:border-[#C699FF]/60 dark:border-[#333] dark:bg-[#101010] dark:hover:border-[#8054c6]"
                  >
                    <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E5E5] bg-zinc-50 text-zinc-700 dark:border-[#333] dark:bg-[#191919] dark:text-zinc-200">
                      <Icon size={18} />
                    </div>
                    <h2 className="mb-2 text-lg font-bold tracking-tight">{card.title}</h2>
                    <p className="mb-5 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {card.description}
                    </p>
                    {card.href && card.action && (
                      <ActionLink href={card.href}>{card.action}</ActionLink>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {content.pathways && (
            <div className="mb-14 space-y-5">
              {content.pathways.map((pathway) => (
                <section key={pathway.title} className="rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-sm dark:border-[#333] dark:bg-[#101010] sm:p-8">
                  <div className="mb-6 flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3edff] text-[#6f45d6] dark:bg-[#21182e] dark:text-[#C699FF]">
                      <GraduationCap size={19} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold tracking-tight">{pathway.title}</h2>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{pathway.description}</p>
                    </div>
                  </div>
                  <ol className="flex flex-wrap items-center gap-2">
                    {pathway.topics.map((topic, index) => (
                      <li key={topic.href} className="flex items-center gap-2">
                        <Link
                          href={topic.href}
                          className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-zinc-50 px-3 py-2 text-sm font-semibold transition-colors hover:border-[#C699FF]/60 hover:bg-[#faf7ff] dark:border-[#333] dark:bg-[#171717] dark:hover:bg-[#21182e]"
                        >
                          <span className="text-xs text-zinc-400">{index + 1}</span>
                          {topic.label}
                        </Link>
                        {index < pathway.topics.length - 1 && (
                          <ArrowRight aria-hidden="true" size={14} className="text-zinc-400" />
                        )}
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>
          )}

          {content.sections && (
            <div className="mb-14 max-w-4xl space-y-8">
              {content.sections.map((section) => (
                <section key={section.title} className="border-t border-[#E5E5E5] pt-5 dark:border-[#333]">
                  <h2 className="mb-4 text-xl font-bold tracking-tight">{section.title}</h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mb-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-3">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          <Check size={16} className="mt-0.5 shrink-0 text-[#6f45d6] dark:text-[#C699FF]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          )}

          {content.cta && (
            <section className="flex flex-col gap-5 rounded-3xl border border-[#E5E5E5] bg-zinc-50 p-6 dark:border-[#333] dark:bg-[#101010] sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="max-w-2xl">
                <h2 className="mb-2 text-xl font-bold tracking-tight">{content.cta.title}</h2>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{content.cta.description}</p>
              </div>
              <ActionLink href={content.cta.href}>{content.cta.label}</ActionLink>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
