import React from "react";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
        <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
          Welcome to{" "}
          <span className="font-semibold text-blue-600">ShoeVista</span>, your
          ultimate online destination for high-quality footwear for men, women,
          and kids. We provide a seamless shopping experience with products from
          top brands like Adidas, Puma, and Skechers.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-blue-50 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-2">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            To provide stylish, comfortable, and durable footwear to customers
            across India, all while delivering an exceptional online shopping
            experience.
          </p>
        </div>
        <div className="bg-green-50 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-2">Our Vision</h2>
          <p className="text-gray-700 leading-relaxed">
            To become the most trusted online footwear store, connecting people
            with the best brands and trends in the market.
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-6">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-2">Quality Footwear</h3>
            <p className="text-gray-600">
              Only the best brands and materials ensuring comfort, durability,
              and style.
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-2">Customer First</h3>
            <p className="text-gray-600">
              Exceptional service and fast delivery for a seamless shopping
              experience.
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-2">Latest Trends</h3>
            <p className="text-gray-600">
              Stay ahead with the newest styles and innovations in footwear.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-6">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <img
              src="https://plus.unsplash.com/premium_photo-1689530775582-83b8abdb5020?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFuZG9tJTIwbWFufGVufDB8fDB8fHww"
              alt="Team member"
              className="w-40 h-40 mx-auto rounded-full object-cover mb-4 shadow-lg"
            />
            <h3 className="text-xl font-semibold">Rohit Sharma</h3>
            <p className="text-gray-600">Founder & CEO</p>
          </div>
          <div className="text-center">
            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29tYW58ZW58MHx8MHx8fDA%3D"
              alt="Team member"
              className="w-40 h-40 mx-auto rounded-full object-cover mb-4 shadow-lg"
            />
            <h3 className="text-xl font-semibold">Ananya Mehta</h3>
            <p className="text-gray-600">Head of Marketing</p>
          </div>
          <div className="text-center">
            <img
              src="https://plus.unsplash.com/premium_photo-1669125725661-24057fb671b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHJhbmRvbSUyMG1hbnxlbnwwfHwwfHx8MA%3D%3D"
              alt="Team member"
              className="w-40 h-40 mx-auto rounded-full object-cover mb-4 shadow-lg"
            />
            <h3 className="text-xl font-semibold">Vikram Singh</h3>
            <p className="text-gray-600">Product Manager</p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-6">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <p className="text-gray-700 mb-2">
              Excellent service and top-quality shoes. Fast delivery and perfect
              fit!
            </p>
            <span className="font-semibold text-gray-800">- Priya R.</span>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <p className="text-gray-700 mb-2">
              Wide range of brands and very user-friendly website. Highly
              recommended.
            </p>
            <span className="font-semibold text-gray-800">- Rahul K.</span>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <p className="text-gray-700 mb-2">
              ShoeVista always has the latest trends. I love shopping here!
            </p>
            <span className="font-semibold text-gray-800">- Sneha M.</span>
          </div>
        </div>
      </section>

      <section className="mt-12 flex justify-center">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="About ShoeVista"
          className="w-full max-w-5xl rounded-lg shadow-lg object-cover"
        />
      </section>
    </div>
  );
};

export default About;
