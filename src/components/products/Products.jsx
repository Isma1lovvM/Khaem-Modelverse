import { useEffect, useState } from "react";
import ProductItem from "../productItem/ProductItem";
import "./products.css";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function Products({ visibleCount, onShowMore }) {
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://68c810475d8d9f51473427eb.mockapi.io/3legant/products`)
      .then((res) => res.json())
      .then((res) => {
        console.log(res);
        setProductsData(res);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const renderProducts = (products) => {
    return products?.map((product, index) => (
      <ProductItem
        key={product.id}
        title={product.name}
        price={product.price}
        id={product.id}
        image={product.image}
        index={index}
      />
    ));
  };

  if (loading) return <p>Loading...</p>;

  const visibleProducts = productsData.slice(0, visibleCount);
  const canShowMore = onShowMore && visibleCount < productsData.length;

  return (
    <>
      <div className="container">
        <div className={`swiperBox ${canShowMore ? "" : "mb"}`}>
          {renderProducts(visibleProducts)}
          {canShowMore && (
            <button className="shopPageBtn" onClick={onShowMore}>
              Show More
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default Products;
