import { Download, FileText } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Resume() {
  return (
    <Layout>
      <div className="mx-auto max-w-5xl px-6 md:px-8 py-10 md:py-16">
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-resume-title">
            Resume
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Download my resume to learn more about my experience, skills, and qualifications.
          </p>
        </header>

        <Card className="w-full">
          <CardContent className="p-6 space-y-4">
            <div className="w-full rounded-xl shadow-lg border">
              <div className="space-y-6">
                <img
                  src="/Resume/resume.png"
                  alt="Resume"
                  className="w-full rounded-lg shadow"
                />
              </div>
            </div>

            {/* Download Button */}
            <a href="/Resume/Mohammad_Shehab_Resume.pdf" download>
              <Button className="w-full" data-testid="button-download-resume">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </a>

          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
