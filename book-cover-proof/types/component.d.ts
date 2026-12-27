/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#title": HTMLInputElement;
  readonly "#ink": HTMLInputElement;
  readonly "#trim": HTMLInputElement;
  readonly "#heading": HTMLHeadingElement;
  readonly "#cover": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
