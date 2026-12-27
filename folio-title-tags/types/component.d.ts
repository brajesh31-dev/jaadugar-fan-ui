/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#title": HTMLInputElement;
  readonly "#category": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#tags": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
