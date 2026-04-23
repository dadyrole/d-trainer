"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import data from "@/data/tks/questions.json";

type Item = { num: number; title: string; bodyHtml: string; source: "textbook" | "external" };
const items = data as Item[];

function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").toLowerCase();
}

const searchCache: Record<number, string> = {};
for (const it of items) {
  searchCache[it.num] = (it.title + " " + stripHtml(it.bodyHtml)).toLowerCase();
}

export default function TksPage() {
  const [q, setQ] = useState("");
  const [allOpen, setAllOpen] = useState<boolean | null>(null);

  const query = q.trim().toLowerCase();
  const filtered = useMemo(
    () => (query ? items.filter((it) => searchCache[it.num].includes(query)) : items),
    [query]
  );

  const total = items.length;
  const textbook = items.filter((i) => i.source === "textbook").length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10 space-y-6">
      <section className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">ТКС</h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          Ответы на {total} вопросов к зачёту по дисциплине «Телекоммуникационные системы».
          Основа — учебное пособие А.А. Савочкина (СевГУ, 2015). {total - textbook} вопросов вне
          пособия отмечены значком ⚠.
        </p>
      </section>

      <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
        <Input
          type="search"
          placeholder="Поиск по вопросам и ответам…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="flex-1"
          aria-label="Поиск"
        />
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setAllOpen(true)}>
            Раскрыть все
          </Button>
          <Button variant="outline" size="sm" onClick={() => setAllOpen(false)}>
            Свернуть все
          </Button>
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        Показано: {filtered.length}
        {filtered.length !== total && <> из {total}</>}
      </div>

      <ul className="space-y-2">
        {filtered.map((it) => (
          <li key={it.num}>
            <details
              key={`${it.num}-${allOpen}`}
              open={allOpen === true}
              className="group rounded-lg border bg-card transition-colors open:border-foreground/40"
            >
              <summary className="cursor-pointer list-none px-4 py-3 flex items-baseline gap-3 select-none hover:bg-accent/40 rounded-lg">
                <span className="font-mono text-xs text-muted-foreground min-w-[2ch] tabular-nums">
                  {it.num}
                </span>
                <span
                  className={
                    it.source === "external"
                      ? "text-amber-500 text-sm"
                      : "text-sky-500 text-sm"
                  }
                  title={it.source === "external" ? "Вне пособия" : "По пособию"}
                >
                  {it.source === "external" ? "⚠" : "📘"}
                </span>
                <span className="flex-1 text-foreground">{it.title}</span>
                <span className="text-muted-foreground text-xs transition-transform group-open:rotate-90">
                  ▸
                </span>
              </summary>
              <div
                className="px-5 pb-4 pt-1 border-t text-sm sm:text-base leading-relaxed tks-body"
                dangerouslySetInnerHTML={{ __html: it.bodyHtml }}
              />
            </details>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="text-center text-muted-foreground py-8">
            Ничего не найдено по запросу «{q}». <Badge variant="outline">попробуйте другой</Badge>
          </li>
        )}
      </ul>
    </div>
  );
}
