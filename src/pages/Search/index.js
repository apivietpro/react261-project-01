import React, { useEffect, useState } from "react";
import { getProducts } from "../../services/Api";
import { useSearchParams, Link, useLocation } from "react-router-dom";
import ProductItem from "../../shared/components/product-item";
import pagination from "../../shared/ultils/pagination";
import { buildUrlPagination } from "../../shared/ultils";
const Search = () => {
  const [products, setProducts] = useState([]);
  const [pages, setPages] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();
  const { pathname, search } = useLocation();
  const keyword = searchParams.get("keyword");
  const page = Number(searchParams.get("page")) || 1;
  const checkPageNumber = (e, pageNumber) => {
    if (!Number.isInteger(pageNumber)) return e.preventDefault();
    return true;
  };
  useEffect(() => {
    getProducts({
      params: {
        keyword,
        page,
        limit: 12,
      },
    })
      .then(({ data }) => {
        setProducts(data.data);
        setPages({ ...data.pages, delta: 2 });
      })
      .catch((error) => console.log(error));
  }, [keyword, page]);
  return (
    <>
      <div>
        {/*	List Product	*/}
        <div className="products">
          <div id="search-result">
            Kết quả tìm kiếm với sản phẩm <span>{keyword}</span>
          </div>
          <div className="product-list card-deck">
            {products.map((item, index) => (
              <ProductItem key={index} item={item} />
            ))}
          </div>
        </div>
        {/*	End List Product	*/}
        <div id="pagination">
          <ul className="pagination">
            {pages.hasPrevPage && (
              <li className="page-item">
                <Link
                  className="page-link"
                  to={buildUrlPagination(pathname, searchParams, page - 1)}
                >
                  Trang trước
                </Link>
              </li>
            )}

            {pagination(pages).map((item, index) => (
              <li
                key={index}
                className={`page-item ${item === pages.page ? "active" : ""}`}
              >
                <Link
                  onClick={(e) => checkPageNumber(e, item)}
                  className="page-link"
                  to={buildUrlPagination(pathname, searchParams, item)}
                >
                  {item}
                </Link>
              </li>
            ))}

            {pages.hasNextPage && (
              <li className="page-item">
                <Link
                  className="page-link"
                  to={buildUrlPagination(pathname, searchParams, page + 1)}
                >
                  Trang sau
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Search;
