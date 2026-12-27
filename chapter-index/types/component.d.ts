/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#remove": HTMLButtonElement;
  readonly "#tabs": HTMLDivElement;
  readonly "#chapter": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
