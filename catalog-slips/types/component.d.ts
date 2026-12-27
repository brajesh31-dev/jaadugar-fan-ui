/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#search": HTMLInputElement;
  readonly "#topic": HTMLSelectElement;
  readonly "#catalog": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
