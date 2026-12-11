export const range = (start: number, end: number) => {
  const length = end - start + 1;
  return Array.from({ length }, (_, i) => start + i);
};

export const findPreviousPage = (page: number, disabledPages: ReadonlySet<number>): number | undefined => {
  for (let previousPage = page - 1; previousPage >= 1; previousPage--) {
    if (!disabledPages.has(previousPage)) {
      return previousPage;
    }
  }
  return undefined;
};

export const findNextPage = (page: number, count: number, disabledPages: ReadonlySet<number>): number | undefined => {
  for (let nextPage = page + 1; nextPage <= count; nextPage++) {
    if (!disabledPages.has(nextPage)) {
      return nextPage;
    }
  }
  return undefined;
};

export const getListOfPages = (
  page: number,
  count: number,
  hidePrevButton: boolean,
  hideNextButton: boolean,
  siblingCount: number,
  boundaryCount: number,
) => {
  const startPages = range(1, Math.min(boundaryCount, count));
  const endPages = range(Math.max(count - boundaryCount + 1, boundaryCount + 1), count);

  const siblingsStart = Math.max(
    Math.min(page - siblingCount, count - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2,
  );

  const siblingsEnd = Math.min(
    Math.max(page + siblingCount, boundaryCount + siblingCount * 2 + 2),
    endPages.length > 0 ? endPages[0] - 2 : count - 1,
  );

  return [
    ...(hidePrevButton ? [] : ['previous']),
    ...startPages,

    ...(siblingsStart > boundaryCount + 2
      ? ['start-ellipsis']
      : boundaryCount + 1 < count - boundaryCount
        ? [boundaryCount + 1]
        : []),

    ...range(siblingsStart, siblingsEnd),

    ...(siblingsEnd < count - boundaryCount - 1
      ? ['end-ellipsis']
      : count - boundaryCount > boundaryCount
        ? [count - boundaryCount]
        : []),

    ...endPages,
    ...(hideNextButton ? [] : ['next']),
  ];
};
