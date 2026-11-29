import { QuoteBlock, TableSoft, TabsSoft, TagSoft } from "bauhaus-react";
import { ARTICLE, CHAPTER_COLUMNS, CHAPTERS } from "../content";

/** Editorial article in Soft: rounded paper panels, pill chapters and a tonal table, no rules. */
export function ArticleSoft() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12">
      <div className="flex flex-col gap-6 rounded-bh-soft bg-bh-paper p-6 lg:col-span-7 md:p-8">
        <TagSoft tone="neutral" className="self-start">
          {ARTICLE.label}
        </TagSoft>
        <h2 className="font-bh-display text-4xl font-normal leading-[1.05] tracking-[-0.02em] md:text-5xl">{ARTICLE.heading}</h2>
        <p className="max-w-xl font-bh-body text-bh-charcoal">{ARTICLE.intro}</p>
        <QuoteBlock cite={ARTICLE.cite} className="font-bh-display font-normal">
          {ARTICLE.quote}
        </QuoteBlock>
      </div>
      <div className="flex flex-col gap-6 lg:col-span-5">
        <ul className="flex flex-wrap gap-2 rounded-bh-soft bg-bh-paper p-4">
          {ARTICLE.outline.map((item) => (
            <li key={item}>
              <TagSoft tone="neutral">{item}</TagSoft>
            </li>
          ))}
        </ul>
        <div className="flex flex-col rounded-bh-soft bg-bh-paper p-3 text-bh-ink md:p-6">
          <TabsSoft
            label={ARTICLE.tabsLabel}
            items={[
              {
                id: "table",
                title: ARTICLE.contentsTitle,
                content: <TableSoft aria-label={ARTICLE.contentsLabel} columns={CHAPTER_COLUMNS} rows={CHAPTERS} getRowId={(row) => row.id} />,
              },
              { id: "notes", title: ARTICLE.notesTitle, content: <p className="py-4 text-bh-charcoal">{ARTICLE.notes}</p> },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
