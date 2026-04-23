"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SUBJECTS, getSubject } from "@/subjects";

function matchSubject(pathname: string): string | null {
  const m = pathname.match(/^\/subjects\/([^/]+)(?:\/|$)/);
  return m ? m[1] : null;
}

export default function AppHeader() {
  const pathname = usePathname() ?? "/";
  const slug = matchSubject(pathname);
  const subject = slug ? getSubject(slug) : null;

  return (
    <header className="border-b bg-card/60 backdrop-blur supports-[backdrop-filter]:bg-card/50 sticky top-0 z-40">
      <div className="mx-auto max-w-5xl px-4 py-3 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href="/" className="font-semibold tracking-tight text-foreground">
          d-trainer
        </Link>

        {subject && (
          <>
            <span className="text-muted-foreground">/</span>
            <Link
              href={`/subjects/${subject.slug}`}
              className="font-medium text-foreground"
            >
              {subject.shortTitle}
            </Link>
            <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              {subject.kind === "trainer" && (
                <>
                  <Link href={`/subjects/${subject.slug}/topics`} className="hover:text-foreground">Темы</Link>
                  <Link href={`/subjects/${subject.slug}/questions`} className="hover:text-foreground">Вопросы</Link>
                  <Link href={`/subjects/${subject.slug}/stats`} className="hover:text-foreground">Статистика</Link>
                  <Link href={`/subjects/${subject.slug}/lectures`} className="hover:text-foreground">Лекции</Link>
                </>
              )}
            </nav>
          </>
        )}

        {!subject && (
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground ml-auto">
            {SUBJECTS.map((s) => (
              <Link key={s.slug} href={`/subjects/${s.slug}`} className="hover:text-foreground">
                {s.shortTitle}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
