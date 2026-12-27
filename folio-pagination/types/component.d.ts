/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#total": HTMLInputElement;
  readonly "#jump": HTMLInputElement;
  readonly "#go": HTMLButtonElement;
  readonly "#prev": HTMLButtonElement;
  readonly "#next": HTMLButtonElement;
  readonly "#page": HTMLDivElement;
  readonly "#status": HTMLParagraphElement;
}
