
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./CartSlice";

const plants = [
  {
    id: 1,
    name: "Snake Plant",
    price: 450,
    category: "Air Purifying",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400",
  },
  {
    id: 2,
    name: "Peace Lily",
    price: 550,
    category: "Air Purifying",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400",
  },
  {
    id: 3,
    name: "Spider Plant",
    price: 400,
    category: "Air Purifying",
    image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400",
  },
  {
    id: 4,
    name: "Areca Palm",
    price: 700,
    category: "Air Purifying",
    image: "https://images.unsplash.com/photo-1632207691143-643e2c7a6923?w=400",
  },
  {
    id: 5,
    name: "Aloe Vera",
    price: 350,
    category: "Air Purifying",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400",
  },
  {
    id: 6,
    name: "Rubber Plant",
    price: 650,
    category: "Air Purifying",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400",
  },
  {
    id: 7,
    name: "Jade Plant",
    price: 300,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400",
  },
  {
    id: 8,
    name: "Echeveria",
    price: 280,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400",
  },
  {
    id: 9,
    name: "Haworthia",
    price: 320,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400",
  },
  {
    id: 10,
    name: "Zebra Plant",
    price: 380,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400",
  },
  {
    id: 11,
    name: "Burro's Tail",
    price: 420,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400",
  },
  {
    id: 12,
    name: "String of Pearls",
    price: 500,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400",
  },
  {
    id: 13,
    name: "Monstera",
    price: 900,
    category: "Tropical Plants",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400",
  },
  {
    id: 14,
    name: "Fiddle Leaf Fig",
    price: 1200,
    category: "Tropical Plants",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400",
  },
  {
    id: 15,
    name: "Calathea",
    price: 850,
    category: "Tropical Plants",
    image: "https://images.unsplash.com/photo-1597055181300-a8b4be5e7b1c?w=400",
  },
  {
    id: 16,
    name: "Bird of Paradise",
    price: 1500,
    category: "Tropical Plants",
    image: "https://images.unsplash.com/photo-1632207691143-643e2c7a6923?w=400",
  },
  {
    id: 17,
    name: "Philodendron",
    price: 750,
    category: "Tropical Plants",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400",
  },
  {
    id: 18,
    name: "Pothos",
    price: 500,
    category: "Tropical Plants",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400",
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.cart || []);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
  };

  const categories = [
    "Air Purifying",
    "Succulents",
    "Tropical Plants",
  ];

  return (
    <div className="product-page">
      <nav className="navbar">
        <h2>Paradise Nursery</h2>

        <div className="nav-links">
          <a href="index.html">Home</a>
          <a href="plants.html">Plants</a>
          <a href="cart.html">
            🛒 Cart ({cartCount})
          </a>
        </div>
      </nav>

      <header className="product-header">
        <h1>Our Beautiful Houseplants</h1>
        <p>Bring nature into your home with Paradise Nursery.</p>
      </header>

      {categories.map((category) => (
        <section className="plant-category" key={category}>
          <h2>{category}</h2>

          <div className="plant-grid">
            {plants
              .filter((plant) => plant.category === category)
              .map((plant) => {
                const isAdded = cart.some(
                  (item) => item.id === plant.id
                );

                return (
                  <div className="plant-card" key={plant.id}>
                    <img src={plant.image} alt={plant.name} />

                    <h3>{plant.name}</h3>
                    <p>Rs. {plant.price}</p>

                    <button
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAdded}
                    >
                      {isAdded ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
