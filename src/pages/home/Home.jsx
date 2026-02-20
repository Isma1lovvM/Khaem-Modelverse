import "./home.css";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import HomeSwiper from "../../components/homeSwiper/HomeSwiper";
import SimplyUnique from "../../components/simpyUnique/SimplyUnique";
import Category from "../../components/category/Category";
import NewArrivals from "../../components/newArrivals/NewArrivals";
import SalePrice from "../../components/salePrice/SalePrice";

function Home() {
  return (
    <main>
      <HomeSwiper />
      <SimplyUnique />
      <Category />
      <NewArrivals />
      <SalePrice />
    </main>
  );
}

export default Home;
