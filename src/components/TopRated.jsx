import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const TopRated = () => {
  const navigate = useNavigate();

  const data = [
    {
      img: "/GenInfo/adidas.jpg",
      title: "Adidas Running Shoes",
      rating: 4.8,
      id: "1",
    },
    { img: "/GenInfo/nike.png", title: "Nike Air Max", rating: 4.6, id: "2" },
    { img: "/GenInfo/puma.jpg", title: "Puma Sneakers", rating: 4.7, id: "3" },
    {
      img: "/GenInfo/skechers.jpg",
      title: "Skechers Comfort",
      rating: 4.5,
      id: "4",
    },
    {
      img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Converse Classic",
      rating: 4.6,
      id: "5",
    },
    {
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Asics Gel",
      rating: 4.7,
      id: "6",
    },
  ];

  const cardVariants = {
    offscreen: { y: 50, opacity: 0 },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", bounce: 0.3, duration: 0.8 },
    },
  };

  return (
    <div className="flex flex-col items-center my-16 w-full px-4 md:px-8">
      <p className="prose prose-2xl font-bold mb-6 text-center">Top Rated</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
        {data.map((product) => (
          <motion.div
            key={product.id}
            className="relative w-[340px] h-[340px] rounded-lg overflow-hidden shadow-lg cursor-pointer hover:shadow-2xl hover:scale-105 transition-transform duration-300"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardVariants}
          >
            <div className="absolute w-full flex justify-center items-center top-4">
              <p className="font-semibold z-50 text-center text-gray-800 bg-white/50 px-2 rounded">
                {product.title}
              </p>
            </div>

            <motion.img
              src={product.img}
              alt={product.title}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />

            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-white font-semibold px-3 py-1 rounded-full shadow-lg">
              ⭐ {product.rating.toFixed(1)}
            </div>

            <motion.button
              onClick={() => navigate(`/product/${product.id}`)}
              className="absolute inset-0 flex items-center justify-center bg-gray-800 text-white opacity-0 hover:opacity-80 transition-opacity duration-200"
              whileHover={{ scale: 1.02 }}
            >
              Explore →
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TopRated;
