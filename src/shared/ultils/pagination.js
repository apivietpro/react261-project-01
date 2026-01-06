export default ({
  hasNextPage,
  hasPrevPage,
  limit,
  nextPage,
  page,
  prevPage,
  totalItems,
  totalPages,
  delta,
}) => {
  const pagesHtml = [];
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      i === page ||
      (i >= page - delta && i <= page + delta)
    ) {
      pagesHtml.push(i);
    } else if (i === page - delta - 1 || i === page + delta + 1) {
      pagesHtml.push("...");
    }
  }

  // [1,..., 3, 4, 5, 6, 7,... 9]
  return pagesHtml;
};
