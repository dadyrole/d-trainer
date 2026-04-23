import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SUBJECTS } from "@/subjects";

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14 space-y-8">
      <section>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">d-trainer</h1>
        <p className="mt-2 text-muted-foreground">
          Учебный хаб: тренажёры и справочники по разным дисциплинам. Выберите предмет.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {SUBJECTS.map((s) => (
          <Link key={s.slug} href={`/subjects/${s.slug}`}>
            <Card className="hover:border-foreground transition-colors h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {s.title}
                  <Badge variant="outline">
                    {s.kind === "trainer" ? "тренажёр" : "справочник"}
                  </Badge>
                </CardTitle>
                <CardDescription>{s.description}</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {s.shortTitle} · /subjects/{s.slug}/
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
