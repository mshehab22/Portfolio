import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { ProjectSection } from "@/components/ProjectSection";
import { profile } from "@/data/profile";
import { getBriefProjects, getFeaturedProjects, inDevelopmentNote } from "@/data/projects";

export default function Home() {
  return (
    <Layout>
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-hero-name">
              {profile.name}
            </h1>
            <p className="text-xl md:text-2xl font-medium text-muted-foreground mb-4" data-testid="text-hero-headline">
              {profile.headline}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4" data-testid="text-hero-subtitle">
              {profile.subtitle}
            </p>
            <p className="font-medium text-foreground mb-8" data-testid="text-hero-availability">
              {profile.availability}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/projects" data-testid="nav-cta-projects">
                <Button size="lg" className="bg-neutral-600 text-white hover:bg-neutral-700" data-testid="button-view-projects">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact" data-testid="nav-cta-contact">
                <Button size="lg" variant="outline" data-testid="button-contact">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <ProjectSection id="software" title="Software" projects={getFeaturedProjects("Software")} />
          <div className="border-t border-border" />
          <ProjectSection
            id="games"
            title="Games"
            projects={getFeaturedProjects("Game")}
            briefProjects={getBriefProjects("Game")}
            note={inDevelopmentNote}
          />
        </div>
      </div>
    </Layout>
  );
}
