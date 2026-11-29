import { DisplayHeading, QuoteBlock, RuledList, SectionLabel, Shape, TablePlayful, TabsPlayful } from "bauhaus-react";
import { ARTICLE, CHAPTER_COLUMNS, CHAPTERS } from "../content";
import { SHARP_PAD } from "../ScreenFrame";

/** Editorial article in Playful: display type in caps, a blue circle, ink-ruled table and tabs. */
export function ArticlePlayful() {
  return (
    <div className={`grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 ${SHARP_PAD}`}>
      <div className="lg:col-span-7">
        <SectionLabel marker={ARTICLE.marker}>{ARTICLE.label}</SectionLabel>
        <div className="mt-4 flex items-start justify-between gap-4">
          <DisplayHeading as="h2" size="xl">
            {ARTICLE.heading}
          </DisplayHeading>
          <Shape kind="circle" color="blue" className="hidden size-16 shrink-0 sm:block" aria-hidden="true" />
        </div>
        <p className="mt-6 max-w-xl font-bh-body">{ARTICLE.intro}</p>
        <QuoteBlock cite={ARTICLE.cite} className="mt-8">
          {ARTICLE.quote}
        </QuoteBlock>
      </div>
      <div className="flex flex-col gap-8 lg:col-span-5">
        <RuledList items={ARTICLE.outline.map((content, i) => ({ content, offset: i as 0 | 1 | 2 | 3 }))} className="border-bh-ink" />
        <TabsPlayful
          label={ARTICLE.tabsLabel}
          items={[
            {
              id: "table",
              title: ARTICLE.contentsTitle,
              content: <TablePlayful aria-label={ARTICLE.contentsLabel} columns={CHAPTER_COLUMNS} rows={CHAPTERS} getRowId={(row) => row.id} />,
            },
            { id: "notes", title: ARTICLE.notesTitle, content: <p className="py-4">{ARTICLE.notes}</p> },
          ]}
        />
      </div>
    </div>
  );
}
