import React, { useEffect, useState } from "react";
import "./singlePage.css";
import { useParams } from "react-router-dom";
import { Skeleton, Space, Button } from "antd";

function SinglePage({}) {
  let { id } = useParams();
  const [data, setData] = useState(null);
  const [mainImg, setMainImg] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://68c810475d8d9f51473427eb.mockapi.io/3legant/products/${id}`)
      .then((res) => res.json())
      .then((res) => {
        setData(res);
        setMainImg(res.image[0]);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <section className="section">
      <div className="container">
        <div className="productContainer">
          <div className="productCenter">
            {/* Left image */}
            <div className="leftContainer">
              <div className="productLeft">
                {loading ? (
                  <Skeleton.Image style={{ width: 400, height: 450 }} active />
                ) : (
                  <img
                    className="productLeftImg"
                    src={mainImg}
                    alt="Main product"
                  />
                )}
              </div>
            </div>

            {/* Right content */}
            <div className="productRightContainer">
              <div className="productRight">
                {loading ? (
                  <Space orientation="vertical" size={12}>
                    <Skeleton.Input style={{ width: 300 }} active />
                    <Skeleton.Node style={{ width: 550 }} active />
                    <Skeleton.Input style={{ width: 250 }} active />
                    <Skeleton.Input style={{ width: 250 }} active />
                  </Space>
                ) : (
                  <>
                    <h2>{data?.name}</h2>
                    <p>{data?.description}</p>
                    <p className="pt">{data?.age} age</p>
                    <span>
                      <p className="wn">{data?.price}</p>
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SinglePage;
