import { Navigate } from "react-router";

export const BestSellers = () => {
  const data = [
    {
      src: "https://plus.unsplash.com/premium_photo-1689530775582-83b8abdb5020?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFuZG9tJTIwbWFufGVufDB8fDB8fHww",
      name: "Jhon Wick",
    },
    {
      src: "https://plus.unsplash.com/premium_photo-1669125725661-24057fb671b9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHJhbmRvbSUyMG1hbnxlbnwwfHwwfHx8MA%3D%3D",
      name: "Michel Bruce",
    },
    {
      src: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Bob Dekein",
    },
    {
      src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29tYW58ZW58MHx8MHx8fDA%3D",
      name: "Luna lili",
    },
  ];

  return (
    <div className="flex flex-col items-center my-16 w-full">
      <p className="prose prose-2xl font-bold mb-6 text-center">Best Sellers</p>
      <div className="flex flex-wrap justify-center">
        {data.map((elem, id) => (
          <div
            key={id}
            className="relative w-[340px] h-[340px] mx-2 mb-6 hover:text-white"
          >
            <div className="absolute w-full flex justify-center items-center top-4">
              <p className="logo font-semibold z-50 text-center">{elem.name}</p>
            </div>
            <img
              src={elem.src}
              alt={elem.name}
              className="w-full h-full object-cover rounded-md"
            />
            <button
              onClick={() => Navigate(elem.to)}
              className="absolute inset-0 flex items-center justify-center
                             bg-gray-800 text-white opacity-0 hover:opacity-80 transition-opacity duration-200"
            >
              
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
