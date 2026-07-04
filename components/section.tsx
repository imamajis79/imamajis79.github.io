import type { ReactNode } from "react";

const importantWords = [
  "Karoseri",
  "workshop",
  "Layanan",
  "armada",
  "Proses",
  "Kepercayaan",
  "Pertanyaan",
  "spesifikasi",
  "legalitas",
  "WhatsApp"
];

function stripEndingPunctuation(text: string) {
  return text.trim().replace(/[.,;:!?]+$/g, "");
}

function formatHeadingText(text: string) {
  const cleanText = stripEndingPunctuation(text)
    .replace(/\s+dan\s+/gi, " & ")
    .replace(/\s+serta\s+/gi, " & ");

  if (cleanText.length < 68) {
    return cleanText.replace(/,\s*/g, " ");
  }

  return cleanText
    .replace(/,\s*/g, "\n")
    .replace(/\s+(untuk|dengan|agar|sebelum|sesuai)\s+/i, "\n$1 ")
    .replace(/\n{2,}/g, "\n");
}

function formatDescriptionText(text: string) {
  return stripEndingPunctuation(text)
    .replace(/,\s+dan\s+/gi, " & ")
    .replace(/,\s+serta\s+/gi, " & ");
}

function renderHighlightedLine(line: string, highlight?: string, allowAutoHighlight = true): ReactNode {
  const highlightWord = highlight ?? (allowAutoHighlight ? importantWords.find((word) => line.toLocaleLowerCase("id-ID").includes(word.toLocaleLowerCase("id-ID"))) : undefined);

  if (!highlightWord) {
    return line;
  }

  const index = line.toLocaleLowerCase("id-ID").indexOf(highlightWord.toLocaleLowerCase("id-ID"));

  if (index === -1) {
    return line;
  }

  return (
    <>
      {line.slice(0, index)}
      <span className="highlight">{line.slice(index, index + highlightWord.length)}</span>
      {line.slice(index + highlightWord.length)}
    </>
  );
}

function renderHighlightedTitle(title: string, highlight?: string): ReactNode {
  const formattedTitle = formatHeadingText(title);
  const lines = formattedTitle.split("\n").map((line) => line.trim()).filter(Boolean);
  let hasHighlight = false;

  return lines.map((line, index) => {
    const lineHighlight = hasHighlight ? undefined : highlight;
    const shouldAutoHighlight = !hasHighlight && !highlight;
    const highlightedLine = renderHighlightedLine(line, shouldAutoHighlight ? undefined : lineHighlight, shouldAutoHighlight || Boolean(lineHighlight));
    const lineHadHighlight = typeof highlightedLine !== "string";
    hasHighlight = hasHighlight || lineHadHighlight;

    return (
      <span key={`${line}-${index}`} className="section-title-line">
        {highlightedLine}
        {index < lines.length - 1 ? <br /> : null}
      </span>
    );
  });
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  highlight,
  light = false
}: {
  eyebrow: string;
  title: string;
  description?: string;
  highlight?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-header ${light ? "section-header-light" : ""}`}>
      <p className="section-label">{stripEndingPunctuation(eyebrow)}</p>
      <h2 className="section-title">{renderHighlightedTitle(title, highlight)}</h2>
      {description ? <p className="section-description">{formatDescriptionText(description)}</p> : null}
      <span className="section-divider" aria-hidden="true" />
    </div>
  );
}

