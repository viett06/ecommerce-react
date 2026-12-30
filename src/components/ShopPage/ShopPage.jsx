import { useEffect, useState } from "react";
import { useOutletContext, useSearchParams } from "react-router-dom";
import { getBrands, searchProducts } from "@/apis/productsService.js";
import { getErrorMessage } from "@/apis/errors.js";
import Button from "@components/Button/Button.jsx";
import Message from "@components/Message/Message.jsx";
import PageHero from "@components/PageHero/PageHero.jsx";
import Pagination from "@components/Pagination/Pagination.jsx";
import ProductList from "@components/ProductList/ProductList.jsx";
import Filters from "./Filters.jsx";
import { DEFAULT_SORT, FILTER_NAMES, SORT_OPTIONS } from "./constants.js";
import styles from "./styles.module.scss";

const PAGE_SIZE = 12;

// Bộ lọc nằm trên URL, nên tải lại trang hay gửi link cho người khác vẫn giữ nguyên
function ShopPage() {
  const { container, content, intro, toolbar, sortSelect, loading } = styles;
  const { categories } = useOutletContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.toString();
  // result.query: kết quả này của bộ lọc nào, khác với URL nghĩa là đang tải
  const [result, setResult] = useState(null);
  const [brands, setBrands] = useState([]);

  const filters = Object.fromEntries(
    FILTER_NAMES.map((name) => [name, searchParams.get(name) ?? ""])
  );
  const sort = searchParams.get("sort") ?? DEFAULT_SORT;
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);

  useEffect(() => {
    // Không tải được hãng thì vẫn tìm theo danh mục và giá được
    getBrands().then(setBrands).catch(() => {});
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(query);
    const { sortBy, sortDir } =
      SORT_OPTIONS.find(({ value }) => value === params.get("sort")) ?? SORT_OPTIONS[0];
    const controller = new AbortController();
    searchProducts(
      {
        ...Object.fromEntries(FILTER_NAMES.map((name) => [name, params.get(name)])),
        sortBy,
        sortDir,
        page: Math.max(1, Number.parseInt(params.get("page"), 10) || 1) - 1,
        size: PAGE_SIZE,
      },
      controller.signal
    )
      .then((data) => setResult({ query, data }))
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ query, error });
      });
    return () => controller.abort();
  }, [query]);

  // Đổi bộ lọc hay cách sắp xếp thì quay về trang 1
  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams);
    next.delete("page");
    Object.entries(changes).forEach(([name, value]) => {
      if (value) next.set(name, value);
      else next.delete(name);
    });
    setSearchParams(next);
  };

  const isLoading = result?.query !== query;
  const products = result?.data?.content ?? [];
  const total = result?.data?.totalElements ?? 0;
  const category = categories.find(({ id }) => String(id) === filters.categoryId);
  const title = filters.keyword
    ? `Kết quả tìm “${filters.keyword}”`
    : (category?.name ?? "Tất cả sản phẩm");

  return (
    <>
      <PageHero
        key={title}
        title={title}
        parents={title === "Tất cả sản phẩm" ? [] : [{ label: "Sản phẩm", to: "/shop" }]}
      />
      <main className={container}>
        {/* key: bấm Back hay xóa bộ lọc thì các ô nhập cũng đổi theo URL */}
        <Filters
          key={FILTER_NAMES.map((name) => filters[name]).join("|")}
          filters={filters}
          options={{ categories, brands }}
          onApply={updateParams}
        />
        <section className={content} aria-busy={isLoading}>
          {category?.description && !filters.keyword && (
            <p className={intro}>{category.description}</p>
          )}
          <div className={toolbar}>
            <span>{result?.data ? `${total} sản phẩm` : ""}</span>
            <select
              className={sortSelect}
              aria-label="Sắp xếp sản phẩm"
              value={sort}
              onChange={(event) => updateParams({ sort: event.target.value })}
            >
              {SORT_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {!result && <Message title="Đang tải sản phẩm..." />}
          {result?.error && (
            <Message
              title="Không tải được sản phẩm"
              description={getErrorMessage(result.error)}
            />
          )}
          {result?.data && products.length === 0 && (
            <Message title="Không tìm thấy sản phẩm nào">
              <Button
                content="Xóa bộ lọc"
                isPrimary={false}
                onClick={() => setSearchParams({})}
              />
            </Message>
          )}
          <div className={isLoading ? loading : undefined}>
            <ProductList products={products} />
          </div>
          <Pagination
            page={page}
            totalPages={result?.data?.totalPages ?? 0}
            onChange={(nextPage) => updateParams({ page: String(nextPage) })}
          />
        </section>
      </main>
    </>
  );
}

export default ShopPage;
