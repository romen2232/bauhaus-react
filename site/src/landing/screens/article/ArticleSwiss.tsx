import { DisplayHeading, QuoteBlock, RuledList, SectionLabel, TableSwiss, TabsSwiss } from "bauhaus-react";
import { ARTICLE, CHAPTER_COLUMNS, CHAPTERS } from "../content";
import { SHARP_PAD } from "../ScreenFrame";

/** Editorial article in Swiss: one grotesk, hairline rules, colour only as a field. */
export function ArticleSwiss() {
  return (
    <div className={`grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 ${SHARP_PAD}`}>
      <div className="lg:col-span-7">
        <SectionLabel marker={ARTICLE.marker}>{ARTICLE.label}</SectionLabel>
        <DisplayHeading as="h2" size="xl" className="mt-4 font-bh-grotesk font-normal tracking-[-0.03em]">
          {ARTICLE.heading}
        </DisplayHeading>
        <p className="mt-6 max-w-xl font-bh-body text-bh-ink">{ARTICLE.intro}</p>
        <QuoteBlock cite={ARTICLE.cite} className="mt-8 font-bh-grotesk font-normal">
          {ARTICLE.quote}
        </QuoteBlock>
      </div>
      <div className="flex flex-col gap-8 lg:col-span-5">
        <RuledList items={ARTICLE.outline.map((content, i) => ({ content, offset: i as 0 | 1 | 2 | 3 }))} />
        <TabsSwiss
          label={ARTICLE.tabsLabel}
          items={[
            {
              id: "table",
              title: ARTICLE.contentsTitle,
              content: <TableSwiss aria-label={ARTICLE.contentsLabel} columns={CHAPTER_COLUMNS} rows={CHAPTERS} getRowId={(row) => row.id} />,
            },
            { id: "notes", title: ARTICLE.notesTitle, content: <p className="py-4 text-bh-ink">{ARTICLE.notes}</p> },
          ]}
        />
      </div>
    </div>
  );
}
