/**
 * Page order after files were added or removed. Pages are numbered 1 to
 * `pageCount`: added pages go to the end and keep the user's order, while a
 * removal renumbers the pages, so the order starts over.
 */
export function extendPageOrder(
  order: readonly number[],
  pageCount: number
): number[] {
  const kept = pageCount < order.length ? [] : order;
  const added = Array.from(
    { length: pageCount - kept.length },
    (_, index) => kept.length + index + 1
  );
  return [...kept, ...added];
}
