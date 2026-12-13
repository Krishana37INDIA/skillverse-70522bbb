import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BriefcaseBusiness,
  Check,
  Compass,
  GraduationCap,
  Lightbulb,
  MessageCircle,
  Rocket,
  Search,
  Sparkles,
  UsersRound,
  Workflow,
  BookOpen,
  Award,
  CalendarDays,
  ShieldCheck,
  Target,
  Zap,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { readSavedIds, toggleSavedId, writeSavedIds } from "@/lib/skillverse-state";
import { skillverseModules } from "@/lib/skillverse-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Discover SKILLVERSE | Talent, ideas and collaboration" },
      {
        name: "description",
        content:
          "Explore the SKILLVERSE demo: discover talent, startup ideas, learning, community and opportunities in one connected space.",
      },
      { property: "og:title", content: "Discover SKILLVERSE | Talent, ideas and collaboration" },
      {
        property: "og:description",
        content:
          "Explore the SKILLVERSE demo: discover talent, startup ideas, learning, community and opportunities in one connected space.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Opportunity = {
  id: string;
  category: string;
  title: string;
  organisation: string;
  detail: string;
  label: string;
  icon: typeof BriefcaseBusiness;
};

const opportunities: Opportunity[] = [
  {
    id: "design-sprint",
    category: "Design",
    title: "Design a campus companion app",
    organisation: "Northstar Studio · demo",
    detail: "Portfolio project · 2–3 weeks",
    label: "Collaboration",
    icon: Workflow,
  },
  {
    id: "founder-fellowship",
    category: "Startups",
    title: "Young founders idea showcase",
    organisation: "Launch Circle · demo",
    detail: "Open to student founders · 12 days left",
    label: "Competition",
    icon: Rocket,
  },
  {
    id: "product-internship",
    category: "Learning",
    title: "Product research internship",
    organisation: "Goodscope Labs · demo",
    detail: "Remote · Part-time · Beginner friendly",
    label: "Internship",
    icon: Search,
  },
];

const pillars = [
  {
    title: "Talent marketplace",
    description: "Find people who can turn a brief into something real.",
    icon: BriefcaseBusiness,
    tone: "cyan",
    id: "talent",
  },
  {
    title: "Startup launchpad",
    description: "Give an early idea a place to grow and find its people.",
    icon: Rocket,
    tone: "violet",
    id: "startups",
  },
  {
    title: "Idea validation",
    description: "Gather thoughtful feedback before you build further.",
    icon: Lightbulb,
    tone: "amber",
    id: "validation",
  },
  {
    title: "Skill academy",
    description: "Keep learning, then pass what you know on.",
    icon: GraduationCap,
    tone: "mint",
    id: "academy",
  },
  {
    title: "TRAVIX Connect",
    description: "Share progress and meet people moving in your direction.",
    icon: MessageCircle,
    tone: "violet",
    id: "community",
  },
  {
    title: "TRAVIX Teams",
    description: "Bring complementary skills together around a shared goal.",
    icon: UsersRound,
    tone: "cyan",
    id: "teams",
  },
];

const filters = ["All", "Design", "Startups", "Learning"] as const;

const team = [
  { name: "Krishana", role: "CEO" },
  { name: "Harsh", role: "HR" },
  { name: "Kshitiz", role: "CMO" },
  { name: "Krishna", role: "CFO" },
  { name: "Disha", role: "COO" },
];

function Index() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [feedbackRating, setFeedbackRating] = useState("5");
  const [feedbackFeature, setFeedbackFeature] = useState("Talent Marketplace");
  const [feedbackChallenge, setFeedbackChallenge] = useState("");
  const [feedbackIntent, setFeedbackIntent] = useState("Definitely");
  const visibleOpportunities = useMemo(
    () =>
      opportunities.filter(
        (opportunity) => activeFilter === "All" || opportunity.category === activeFilter,
      ),
    [activeFilter],
  );

  useEffect(() => {
    setSavedIds(readSavedIds());
  }, []);

  const submitFeedback = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submission = {
      rating: feedbackRating,
      feature: feedbackFeature,
      challenge: feedbackChallenge.trim(),
      intent: feedbackIntent,
      submittedAt: new Date().toISOString(),
    };
    try {
      const previous = JSON.parse(window.localStorage.getItem("skillverse-feedback") || "[]");
      const entries = Array.isArray(previous) ? previous : [];
      window.localStorage.setItem("skillverse-feedback", JSON.stringify([...entries, submission]));
      setFeedbackChallenge("");
      toast.success("Thank you — your feedback is saved in this browser demo.");
    } catch {
      toast.error("This browser could not save your feedback. No data was sent.");
    }
  };

  const toggleSaved = (id: string, title: string) => {
    const updatedIds = toggleSavedId(savedIds, id);
    setSavedIds(updatedIds);
    if (writeSavedIds(updatedIds)) {
      toast.success(
        updatedIds.includes(id) ? `${title} saved` : `${title} removed from saved items`,
      );
    } else {
      toast.error("This browser could not save your demo changes.");
    }
  };

  return (
    <div>
      <section className="hero-field relative overflow-hidden px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
          <div className="relative z-10 max-w-2xl">
            <Badge className="mb-7 border-primary/25 bg-primary/10 text-primary" variant="outline">
              NEEV INNOVATION PROJECT <span className="mx-2 opacity-50">/</span> TEAM TRAVIX
            </Badge>
            <h1 className="font-display text-5xl font-semibold leading-[1.04] text-foreground sm:text-6xl lg:text-7xl">
              Your Skills.
              <br />
              Your Ideas.
              <br />
              <span className="brand-gradient-text">Your World.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              One connected space to learn, show what you can do, test an idea and meet the people
              who can help it grow.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild className="h-12 rounded-lg px-5 text-sm font-semibold">
                <Link to="/" hash="ecosystem">
                  Explore the ecosystem <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild className="h-12 rounded-lg px-5" variant="outline">
                <Link to="/" hash="join">
                  Join the community <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span className="status-dot" aria-hidden="true" />
                Interactive demo
              </span>
              <span>Sample people and listings are fictional</span>
            </div>
          </div>
          <NetworkScene />
        </div>
        <a className="hero-scroll-link mx-auto mt-8 hidden w-fit items-center gap-2 text-xs text-muted-foreground lg:flex" href="#ecosystem">
          Explore the connected spaces <ArrowDown aria-hidden="true" size={14} />
        </a>
      </section>

      <section className="px-5 py-5 sm:px-8 lg:px-12" aria-label="Project identity">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 border-y border-border/70 py-5">
          <p className="text-sm text-muted-foreground">
            Built around one simple journey: <span className="text-foreground">learn → show → connect → create</span>
          </p>
          <span className="rounded-full border border-border px-3 py-1 text-[11px] font-medium text-muted-foreground">
            DEMO CONTENT · NO EXTERNAL SERVICES
          </span>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12" id="ecosystem">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="section-kicker">A connected ecosystem</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
                One place. Many ways forward.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              Move from learning a skill to sharing it, from a first idea to a team that can build it.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map(({ title, description, icon: Icon, tone }) => (
              <article className="pillar-card group" key={title}>
                <div className={`pillar-icon pillar-icon--${tone}`}>
                  <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{description}</p>
                  </div>
                  <ArrowUpRight className="mt-1 shrink-0 text-muted-foreground transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" size={16} aria-hidden="true" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 lg:px-12" aria-label="How SKILLVERSE works">
        <div className="journey-panel mx-auto max-w-7xl p-5 sm:p-8">
          <div className="mb-7 text-center">
            <p className="section-kicker">A simple path forward</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-foreground sm:text-3xl">From potential to progress.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Discover", detail: "Find skills, people and possibilities.", Icon: Compass, tone: "cyan" },
              { label: "Connect", detail: "Meet collaborators with shared goals.", Icon: Users, tone: "violet" },
              { label: "Create", detail: "Shape ideas into projects and prototypes.", Icon: Lightbulb, tone: "amber" },
              { label: "Grow", detail: "Learn, share progress and find opportunities.", Icon: Rocket, tone: "mint" },
            ].map(({ label, detail, Icon, tone }, index) => (
              <div className="journey-step" key={label}>
                <div className={`journey-icon journey-icon--${tone}`}><Icon size={21} aria-hidden="true" /></div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="journey-number">0{index + 1}</span>
                  <h3 className="font-display text-lg font-semibold text-foreground">{label}</h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12" id="modules">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="section-kicker">Explore the full platform</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">More than six features. One ecosystem.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">A wider look at the tools SKILLVERSE brings together, from discovering talent to building safer communities.</p>
            </div>
            <span className="module-count"><Sparkles size={14} aria-hidden="true" /> 20 connected modules</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {skillverseModules.map(({ id, number, title, summary, status, Icon, group }) => (
              <article className="module-card" key={id}>
                <div className="flex items-start justify-between gap-3">
                  <div className="module-icon"><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></div>
                  <span className="module-number">{number}</span>
                </div>
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[.16em] text-primary">{group}</p>
                <h3 className="mt-2 font-display text-base font-semibold text-foreground">{title}</h3>
                <p className="mt-2 min-h-[3.5rem] text-xs leading-5 text-muted-foreground">{summary}</p>
                <div className="mt-4 flex items-center gap-2 border-t border-border/70 pt-3">
                  <span className="module-status-dot" />
                  <span className="text-[10px] text-muted-foreground">{status}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Module descriptions and sample statuses are part of the prototype. Features requiring real accounts, moderation or external services are not represented as live services.</p>
        </div>
      </section>

      <section className="discovery-band px-5 py-16 sm:px-8 sm:py-20 lg:px-12" id="opportunities">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="max-w-md">
            <p className="section-kicker">A few next steps</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Find a place to begin.
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Explore sample opportunities and save the ones you want to revisit. These examples
              are for demonstration only; nothing is sent to an organiser.
            </p>
            <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter opportunities">
              {filters.map((filter) => (
                <Button
                  aria-pressed={activeFilter === filter}
                  className="rounded-full px-4"
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  size="sm"
                  variant={activeFilter === filter ? "secondary" : "outline"}
                >
                  {filter}
                </Button>
              ))}
            </div>
          </div>
          <div className="space-y-3" aria-live="polite">
            {visibleOpportunities.map((opportunity) => {
              const Icon = opportunity.icon;
              const isSaved = savedIds.includes(opportunity.id);
              return (
                <article className="opportunity-row" key={opportunity.id}>
                  <div className="opportunity-symbol">
                    <Icon aria-hidden="true" size={19} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-medium text-foreground">{opportunity.title}</h3>
                      <Badge variant="outline" className="border-border text-muted-foreground">
                        {opportunity.label}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {opportunity.organisation} <span className="mx-1.5 opacity-50">·</span>{" "}
                      {opportunity.detail}
                    </p>
                  </div>
                  <Button
                    aria-label={`${isSaved ? "Unsave" : "Save"} ${opportunity.title}`}
                    aria-pressed={isSaved}
                    className="shrink-0"
                    onClick={() => toggleSaved(opportunity.id, opportunity.title)}
                    size="icon"
                    title={isSaved ? "Remove saved item" : "Save opportunity"}
                    variant="ghost"
                  >
                    {isSaved ? <Check aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
                  </Button>
                </article>
              );
            })}
            {visibleOpportunities.length === 0 && (
              <div className="rounded-lg border border-dashed border-border px-5 py-8 text-center text-sm text-muted-foreground">
                No sample opportunities in this category yet.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12" id="talent">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="section-kicker">Made for momentum</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
                From first spark to shared work.
              </h2>
            </div>
            <span className="hidden items-center gap-2 text-xs text-muted-foreground sm:inline-flex">
              <Sparkles aria-hidden="true" size={15} /> Examples shown in demo mode
            </span>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <SpotlightCard
              icon={<Compass aria-hidden="true" size={18} />}
              label="TALENT"
              title="Find a skill that fits the brief."
              detail="Browse a sample creative community across design, research, writing and code."
              avatar="AS"
              avatarName="Aarav Shah"
              meta="Product designer · demo"
            />
            <SpotlightCard
              icon={<Lightbulb aria-hidden="true" size={18} />}
              label="STARTUPS"
              title="Give an early idea a home."
              detail="Share the problem, your approach and the kind of collaborators you hope to meet."
              avatar="MP"
              avatarName="Mira Patel"
              meta="Founder · demo"
            />
            <SpotlightCard
              icon={<UsersRound aria-hidden="true" size={18} />}
              label="TEAMS"
              title="Make better work together."
              detail="Bring different strengths to one clear goal, then keep the work moving."
              avatar="TR"
              avatarName="Team Orbit"
              meta="Student project · demo"
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 lg:px-12" id="community">
        <div className="community-strip mx-auto flex max-w-7xl flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex max-w-2xl items-start gap-4">
            <div className="community-mark"><MessageCircle aria-hidden="true" size={19} /></div>
            <div>
              <p className="section-kicker">TRAVIX Connect · sample post</p>
              <p className="mt-2 text-lg font-medium leading-7 text-foreground">
                “We tested three onboarding ideas with classmates and found a simpler way to help
                new learners start.”
              </p>
              <p className="mt-3 text-xs text-muted-foreground">Nisha Verma · learning project · demo</p>
            </div>
          </div>
          <Button asChild className="shrink-0" variant="outline">
            <Link to="/" hash="ecosystem">See how it connects <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12" id="feedback">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="max-w-md">
            <p className="section-kicker">Help shape what comes next</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Your feedback matters.
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Tell us what would make SKILLVERSE more useful. This is a prototype feedback form:
              responses stay in this browser and are not sent to a server.
            </p>
            <span className="mt-5 inline-flex rounded-full border border-border px-3 py-1 text-[11px] font-medium text-muted-foreground">
              LOCAL DEMO · PRIVATE TO THIS BROWSER
            </span>
          </div>
          <form className="rounded-xl border border-border bg-card p-5 sm:p-7" onSubmit={submitFeedback}>
            <div className="grid gap-6">
              <label className="grid gap-2 text-sm font-medium text-foreground">
                1. How useful do you think SKILLVERSE would be for students and young creators?
                <select className="h-11 rounded-md border border-input bg-background px-3 text-sm" onChange={(event) => setFeedbackRating(event.target.value)} value={feedbackRating}>
                  {[1, 2, 3, 4, 5].map((rating) => <option key={rating} value={rating}>{rating} {rating === 1 ? "— Not useful" : rating === 5 ? "— Extremely useful" : ""}</option>)}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-medium text-foreground">
                2. Which SKILLVERSE feature interests you the most?
                <select className="h-11 rounded-md border border-input bg-background px-3 text-sm" onChange={(event) => setFeedbackFeature(event.target.value)} value={feedbackFeature}>
                  {["Talent Marketplace", "TRAVIX Connect", "Idea Validation Lab", "Startup Launchpad", "Skill Academy", "Opportunity Hub"].map((feature) => <option key={feature}>{feature}</option>)}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-medium text-foreground">
                3. What is the biggest challenge you face while finding collaborators or opportunities?
                <textarea className="min-h-24 resize-y rounded-md border border-input bg-background px-3 py-2 text-sm font-normal" maxLength={500} onChange={(event) => setFeedbackChallenge(event.target.value)} placeholder="Share a challenge (optional details)…" value={feedbackChallenge} />
              </label>
              <fieldset className="grid gap-3">
                <legend className="text-sm font-medium text-foreground">4. Would you use or recommend SKILLVERSE if it becomes fully functional?</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {["Definitely", "Maybe", "Not Sure", "No"].map((choice) => (
                    <label className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-xs transition-colors ${feedbackIntent === choice ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground"}`} key={choice}>
                      <input checked={feedbackIntent === choice} className="accent-current" name="feedback-intent" onChange={() => setFeedbackIntent(choice)} type="radio" value={choice} />
                      {choice}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90" type="submit">
                Submit feedback <ArrowRight aria-hidden="true" size={16} />
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12" id="team">
        <div className="mx-auto max-w-7xl border-t border-border/70 pt-12">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <img className="team-brand-logo mb-6" src="/__l5e/assets-v1/76b1879e-ce6c-4269-9b8c-adca73ac7858/team-travix-logo.jpg" alt="Team TRAVIX" />
              <p className="section-kicker">The people behind the project</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
                Meet Team TRAVIX.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
                SKILLVERSE is a connected digital ecosystem for talent, entrepreneurship, education,
                networking and collaboration.
              </p>
              <p className="mt-4 text-xs text-muted-foreground">NEEV Innovation Project · Class XI-D</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {team.map((member, index) => (
                <div className="team-member" key={member.name}>
                  <span className={`team-avatar team-avatar--${index + 1}`} aria-hidden="true">
                    {member.name.slice(0, 1)}
                  </span>
                  <span className="mt-3 block text-sm font-semibold text-foreground">{member.name}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{member.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 pt-6 sm:px-8 lg:px-12" id="join">
        <div className="join-band mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div>
            <p className="section-kicker">A prototype for possibilities</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">
              Your next opportunity starts here.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
              Explore the spaces, save an opportunity and create a local demo profile to see the
              experience take shape.
            </p>
          </div>
          <Button
            className="h-12 shrink-0 rounded-lg px-5"
            onClick={() => window.dispatchEvent(new CustomEvent("skillverse:open-profile"))}
          >
            Create a demo profile <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </section>
    </div>
  );
}

function NetworkScene() {
  const nodes = [
    { label: "Talent", icon: BriefcaseBusiness, className: "network-node--talent" },
    { label: "Ideas", icon: Lightbulb, className: "network-node--ideas" },
    { label: "Learning", icon: GraduationCap, className: "network-node--learning" },
    { label: "Teams", icon: UsersRound, className: "network-node--teams" },
    { label: "Community", icon: MessageCircle, className: "network-node--community" },
    { label: "Opportunities", icon: Compass, className: "network-node--opportunities" },
  ];

  return (
    <div className="network-scene" role="img" aria-label="Six connected SKILLVERSE spaces">
      <div className="network-stage" aria-hidden="true">
        <div className="network-ring network-ring--outer" />
        <div className="network-ring network-ring--inner" />
        {nodes.map(({ label, className }) => (
          <span className={`network-link ${className}`} key={`wire-${label}`} />
        ))}
        <div className="network-center">
          <span className="network-center-mark"><Sparkles size={20} aria-hidden="true" /></span>
          <strong>SKILLVERSE</strong>
          <span>one connected world</span>
        </div>
        {nodes.map(({ label, icon: Icon, className }) => (
          <div className={`network-node ${className}`} key={label}>
            <span><Icon size={16} aria-hidden="true" /></span>
            <small>{label}</small>
          </div>
        ))}
      </div>
      <div className="network-caption">
        <span className="network-caption-dot" />
        Ideas move further when people meet.
      </div>
    </div>
  );
}

function SpotlightCard({
  icon,
  label,
  title,
  detail,
  avatar,
  avatarName,
  meta,
}: {
  icon: React.ReactNode;
  label: string;
  title: string;
  detail: string;
  avatar: string;
  avatarName: string;
  meta: string;
}) {
  return (
    <article className="spotlight-card">
      <div className="flex items-center justify-between">
        <span className="spotlight-icon">{icon}</span>
        <span className="text-[10px] font-semibold tracking-normal text-muted-foreground">{label}</span>
      </div>
      <h3 className="mt-8 font-display text-xl font-semibold leading-7 text-foreground">{title}</h3>
      <p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">{detail}</p>
      <div className="mt-7 flex items-center gap-3 border-t border-border/70 pt-4">
        <span className="person-avatar" aria-hidden="true">{avatar}</span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-foreground">{avatarName}</span>
          <span className="mt-0.5 block truncate text-xs text-muted-foreground">{meta}</span>
        </span>
        <ArrowUpRight className="ml-auto text-muted-foreground" size={16} aria-hidden="true" />
      </div>
    </article>
  );
}