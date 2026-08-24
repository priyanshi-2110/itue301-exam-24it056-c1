import RestaurantCard from "../components/RestaurantCard";

function RestaurantsPage() {
  const restaurants = [
    {
      name: "Spice Hub",
      cuisine: "Indian",
      rating: 4.5,
      isOpen: true,
    },
    {
      name: "Pizza Point",
      cuisine: "Italian",
      rating: 4.2,
      isOpen: false,
    },
  ];

  return (
    <div>
      <h1>Restaurants</h1>

      {restaurants.map((restaurant) => (
        <RestaurantCard
          key={restaurant.name}
          name={restaurant.name}
          cuisine={restaurant.cuisine}
          rating={restaurant.rating}
          isOpen={restaurant.isOpen}
        />
      ))}
    </div>
  );
}

export default RestaurantsPage;