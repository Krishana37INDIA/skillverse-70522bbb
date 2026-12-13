import { Link, Outlet } from "@tanstack/react-router";
import { ArrowUpRight, Bell, LogOut, Menu, Search, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  clearDemoProfile,
  readDemoProfile,
  writeDemoProfile,
  type DemoProfile,
} from "@/lib/skillverse-state";

const navItems = [
  { label: "Ecosystem", hash: "ecosystem" },
  { label: "Modules", hash: "modules" },
  { label: "Talent", hash: "talent" },
  { label: "Opportunities", hash: "opportunities" },
  { label: "Community", hash: "community" },
  { label: "Team", hash: "team" },
];

const searchItems = [
  { name: "Talent marketplace", type: "Pillar", description: "Skills, portfolios and services" },
  { name: "20 connected modules", type: "Explore", description: "Browse the full SKILLVERSE ecosystem" },
  { name: "Startup launchpad", type: "Pillar", description: "Early ideas and collaborators" },
  { name: "Idea validation", type: "Pillar", description: "Surveys and early feedback" },
  { name: "Skill academy", type: "Pillar", description: "Learn and teach" },
  { name: "TRAVIX Connect", type: "Pillar", description: "Community posts and updates" },
  { name: "TRAVIX Teams", type: "Pillar", description: "Find people to build with" },
  { name: "Campus companion app", type: "Opportunity", description: "Design collaboration · demo" },
  { name: "Young founders showcase", type: "Opportunity", description: "Startup competition · demo" },
  { name: "Product research internship", type: "Opportunity", description: "Learning opportunity · demo" },
];

export function SkillverseShell() {
  const [profile, setProfile] = useState<DemoProfile | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setProfile(readDemoProfile());
    const openProfile = () => setProfileOpen(true);
    window.addEventListener("skillverse:open-profile", openProfile);
    return () => window.removeEventListener("skillverse:open-profile", openProfile);
  }, []);

  const matches = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return searchItems.slice(0, 5);
    return searchItems.filter((item) =>
      `${item.name} ${item.type} ${item.description}`.toLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  const createProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextProfile = { displayName: displayName.trim() };
    if (nextProfile.displayName.length < 2) {
      toast.error("Enter a name with at least two characters.");
      return;
    }
    setProfile(nextProfile);
    setProfileOpen(false);
    setDisplayName("");
    if (writeDemoProfile(nextProfile)) {
      toast.success(`Welcome to the demo, ${nextProfile.displayName}.`);
    } else {
      toast.error("Your profile is active for this visit, but this browser did not save it.");
    }
  };

  const signOut = () => {
    clearDemoProfile();
    setProfile(null);
    toast.success("You are signed out of the local demo.");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="site-header sticky top-0 z-40 border-b border-border/80">
        <div className="mx-auto flex h-[4.25rem] max-w-[90rem] items-center justify-between gap-4 px-4 sm:px-7 lg:px-10">
          <Link className="brand-lockup shrink-0" to="/" aria-label="SKILLVERSE home">
            <img className="brand-logo" src="/__l5e/assets-v1/fa42854c-84bc-466d-a008-b2fd9ea959df/skillverse-logo.jpg" alt="" />
            <span className="font-display text-lg font-semibold tracking-normal">SKILLVERSE</span>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                className="nav-link"
                key={item.label}
                to="/"
                hash={item.hash}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
              <DialogTrigger asChild>
                <Button aria-label="Search SKILLVERSE" className="size-9" size="icon" variant="ghost">
                  <Search aria-hidden="true" />
                </Button>
              </DialogTrigger>
              <DialogContent className="search-dialog border-border bg-card sm:max-w-xl">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl">Search SKILLVERSE</DialogTitle>
                  <DialogDescription>Search sample spaces and opportunities in this demo.</DialogDescription>
                </DialogHeader>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} aria-hidden="true" />
                  <Input
                    autoFocus
                    className="h-11 pl-10"
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Try ‘startup’ or ‘design’"
                    value={query}
                  />
                </div>
                <div className="max-h-72 space-y-1 overflow-y-auto" aria-live="polite">
                  {matches.map((item) => (
                    <DialogClose asChild key={item.name}>
                      <Link className="search-result" to="/" hash="ecosystem" onClick={() => setQuery("")}>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium text-foreground">{item.name}</span>
                          <span className="mt-1 block truncate text-xs text-muted-foreground">{item.description}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                          {item.type}<ArrowUpRight size={14} aria-hidden="true" />
                        </span>
                      </Link>
                    </DialogClose>
                  ))}
                  {matches.length === 0 && (
                    <p className="rounded-md px-3 py-6 text-center text-sm text-muted-foreground">
                      No sample results. Try a broader search.
                    </p>
                  )}
                </div>
              </DialogContent>
            </Dialog>

            <Button className="relative size-9" size="icon" title="Notifications" variant="ghost" onClick={() => toast.info("No new demo notifications.")}>
              <Bell aria-hidden="true" />
              <span className="notification-indicator" aria-hidden="true" />
              <span className="sr-only">Notifications</span>
            </Button>

            {profile ? (
              <div className="hidden items-center gap-2 border-l border-border pl-3 sm:flex">
                <span className="profile-chip" aria-hidden="true">{profile.displayName.slice(0, 1).toUpperCase()}</span>
                <span className="max-w-28 truncate text-sm font-medium text-foreground">{profile.displayName}</span>
                <Button aria-label="Sign out of demo profile" onClick={signOut} size="icon" title="Sign out" variant="ghost">
                  <LogOut aria-hidden="true" />
                </Button>
              </div>
            ) : (
              <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
                <DialogTrigger asChild>
                  <Button className="hidden sm:inline-flex" size="sm" variant="ghost">Sign in</Button>
                </DialogTrigger>
                <DialogContent className="border-border bg-card sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="font-display text-2xl">Create a demo profile</DialogTitle>
                    <DialogDescription>
                      Demo mode only. No password, real account or external service is involved.
                    </DialogDescription>
                  </DialogHeader>
                  <form className="space-y-4" onSubmit={createProfile}>
                    <label className="block space-y-2 text-sm font-medium" htmlFor="profile-name">
                      Name
                      <Input
                        autoComplete="name"
                        id="profile-name"
                        minLength={2}
                        onChange={(event) => setDisplayName(event.target.value)}
                        placeholder="How should we greet you?"
                        required
                        value={displayName}
                      />
                    </label>
                    <p className="rounded-md border border-border bg-muted/40 p-3 text-xs leading-5 text-muted-foreground">
                      Your demo profile is stored only in this browser. It is not secure production sign-in.
                    </p>
                    <Button className="w-full" type="submit">Continue in demo mode</Button>
                  </form>
                </DialogContent>
              </Dialog>
            )}

            {!profile && (
              <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
                <DialogTrigger asChild>
                  <Button className="hidden rounded-lg sm:inline-flex" size="sm">
                    Join SKILLVERSE <ArrowUpRight aria-hidden="true" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="border-border bg-card sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="font-display text-2xl">Create a demo profile</DialogTitle>
                    <DialogDescription>Try the prototype with a local-only profile.</DialogDescription>
                  </DialogHeader>
                  <form className="space-y-4" onSubmit={createProfile}>
                    <label className="block space-y-2 text-sm font-medium" htmlFor="join-profile-name">
                      Name
                      <Input
                        autoComplete="name"
                        id="join-profile-name"
                        minLength={2}
                        onChange={(event) => setDisplayName(event.target.value)}
                        placeholder="How should we greet you?"
                        required
                        value={displayName}
                      />
                    </label>
                    <p className="rounded-md border border-border bg-muted/40 p-3 text-xs leading-5 text-muted-foreground">
                      Demo mode only. No password or real account is created; the profile stays in this browser.
                    </p>
                    <Button className="w-full" type="submit">Continue in demo mode</Button>
                  </form>
                </DialogContent>
              </Dialog>
            )}

            <Dialog>
              <DialogTrigger asChild>
                <Button aria-label="Open mobile navigation" className="size-9 xl:hidden" size="icon" variant="outline">
                  <Menu aria-hidden="true" />
                </Button>
              </DialogTrigger>
              <DialogContent className="left-auto right-0 top-0 h-dvh max-w-[20rem] translate-x-0 translate-y-0 rounded-none border-border bg-card p-6 sm:rounded-l-lg">
                <DialogHeader className="text-left">
                  <DialogTitle className="font-display text-xl">SKILLVERSE</DialogTitle>
                  <DialogDescription>Explore the connected spaces.</DialogDescription>
                </DialogHeader>
                <nav className="mt-5 grid gap-1" aria-label="Mobile navigation">
                  {navItems.map((item) => (
                    <DialogClose asChild key={item.label}>
                      <Link className="mobile-nav-link" to="/" hash={item.hash}>{item.label}</Link>
                    </DialogClose>
                  ))}
                </nav>
                {!profile && (
                  <Button className="mt-auto w-full" onClick={() => setProfileOpen(true)}>
                    Join SKILLVERSE <ArrowUpRight aria-hidden="true" />
                  </Button>
                )}
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer border-t border-border/70 px-5 py-9 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link className="brand-lockup" to="/">
              <img className="brand-logo brand-logo--footer" src="/__l5e/assets-v1/fa42854c-84bc-466d-a008-b2fd9ea959df/skillverse-logo.jpg" alt="" />
              <span className="font-display text-base font-semibold">SKILLVERSE</span>
            </Link>
            <p className="mt-2 text-xs text-muted-foreground">Your Skills. Your Ideas. Your World.</p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <Link className="footer-link" to="/" hash="ecosystem">Ecosystem</Link>
            <Link className="footer-link" to="/" hash="modules">All modules</Link>
            <Link className="footer-link" to="/" hash="opportunities">Opportunities</Link>
            <Link className="footer-link" to="/" hash="team">Team TRAVIX</Link>
          </div>
          <div className="flex items-center gap-3">
            <img className="travix-logo" src="/__l5e/assets-v1/76b1879e-ce6c-4269-9b8c-adca73ac7858/team-travix-logo.jpg" alt="Team TRAVIX logo" />
            <p className="text-xs text-muted-foreground">A student prototype · NEEV Innovation Project · Class XI-D</p>
          </div>
        </div>
      </footer>

      {!profile && (
        <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
          <DialogContent className="border-border bg-card sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl">Create a demo profile</DialogTitle>
              <DialogDescription>
                Try the prototype with a local-only profile. No password or real account is involved.
              </DialogDescription>
            </DialogHeader>
            <form className="space-y-4" onSubmit={createProfile}>
              <label className="block space-y-2 text-sm font-medium" htmlFor="mobile-profile-name">
                Name
                <Input
                  autoComplete="name"
                  id="mobile-profile-name"
                  minLength={2}
                  onChange={(event) => setDisplayName(event.target.value)}
                  placeholder="How should we greet you?"
                  required
                  value={displayName}
                />
              </label>
              <p className="rounded-md border border-border bg-muted/40 p-3 text-xs leading-5 text-muted-foreground">
                This profile is saved only in your browser and is not secure production sign-in.
              </p>
              <Button className="w-full" type="submit">Continue in demo mode</Button>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}