import { Layout } from "@/components/layout/Layout";
import { ProjectSection } from "@/components/ProjectSection";
import { getBriefProjects, getFeaturedProjects, inDevelopmentNote } from "@/data/projects";

export default function Projects() {
  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-6 md:px-8 py-16 md:py-24">
        <header className="mb-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-projects-title">
            Projects
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-6">
            Software and games I've built. Each project page covers what I built and the systems behind it.
          </p>
          <nav className="flex gap-3" aria-label="Project sections">
            <a href="#software" className="px-5 py-2.5 text-base font-medium rounded-full bg-muted text-muted-foreground hover:bg-muted/80" data-testid="link-jump-software">
              Software
            </a>
            <a href="#games" className="px-5 py-2.5 text-base font-medium rounded-full bg-muted text-muted-foreground hover:bg-muted/80" data-testid="link-jump-games">
              Games
            </a>
          </nav>
        </header>

        <ProjectSection id="software" title="Software" projects={getFeaturedProjects("Software")} />
        <div className="border-t border-border" />
        <ProjectSection
          id="games"
          title="Games"
          intro="Learning projects where I built gameplay systems in Unreal Engine and Unity."
          projects={getFeaturedProjects("Game")}
          briefProjects={getBriefProjects("Game")}
          note={inDevelopmentNote}
        />
      </div>
    </Layout>
  );
}
