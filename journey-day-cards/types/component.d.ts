/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#date": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#days": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
