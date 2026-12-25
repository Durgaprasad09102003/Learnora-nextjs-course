export default ["Field kit", "Studio lamp", "Trail pack"].map((name, i) => ({
  id: String(i + 1),
  name,
  price: (i + 1) * 1500,
  category: i === 1 ? "Studio" : "Outdoor",
  image: "/images/" + (i + 1) + ".png",
}));
