export type WorkKind = 'leadx' | 'nl2sql';

export interface WorkEntry {
  /** URL segment under /work/ and /zh-cn/work/. */
  route: string;
  /** Matching portfolio collection urlSlug. */
  contentSlug: string;
  /** Which case-study component to render. */
  kind: WorkKind;
}

export const WORK_ENTRIES: WorkEntry[] = [
  { route: 'leadx', contentSlug: 'leadx-case-study', kind: 'leadx' },
  { route: 'nl2sql', contentSlug: 'nl2sql-dify-case-study', kind: 'nl2sql' },
];
