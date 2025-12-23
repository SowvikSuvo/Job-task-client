import React from "react";
import Carousel from "../components/Carousel";
import ShopBy from "../components/ShopBy";
import GenInfo, { Brands } from "../components/GenInfo";
import { BestSellers } from "../components/BestSeller";
import TopRated from "../components/TopRated";

const Home = () => {
  return (
    <div className="max-w-screen-xl xs:w-[95vw] xs:max-w-[95vw] md:w-full mx-auto ">
      <Carousel />
      <GenInfo />
      <Brands />
      <BestSellers></BestSellers>
      <div className="md:w-full md:max-w-full xs:mx-2  sm:mx-auto ">
        <TopRated></TopRated>
      </div>
    </div>
  );
};

export default Home;
