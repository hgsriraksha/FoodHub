// =====================================
// FOODHUB 2.0 - JAVASCRIPT
// =====================================

// FOOD ITEMS

const foods = [
    {
        id: 1,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 199,
        rating: 4.8,
        description: "Classic pizza with extra cheese.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
        id: 2,
        name: "Veg Burger",
        category: "Burger",
        price: 99,
        rating: 4.6,
        description: "Crispy patty with fresh vegetables.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 3,
        name: "Italian Pasta",
        category: "Pasta",
        price: 149,
        rating: 4.7,
        description: "Creamy pasta with delicious herbs.",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },
    {
        id: 4,
        name: "Masala Dosa",
        category: "Indian",
        price: 89,
        rating: 4.9,
        description: "Golden dosa with potato masala.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600"
    },
    {
        id: 5,
        name: "Paneer Biryani",
        category: "Indian",
        price: 179,
        rating: 4.8,
        description: "Fragrant rice with paneer spices.",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600"
    },
    {
        id: 6,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 119,
        rating: 4.9,
        description: "Rich and delicious chocolate cake.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    },
    {
        id: 7,
        name: "French Fries",
        category: "Burger",
        price: 79,
        rating: 4.5,
        description: "Golden and crispy potato fries.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    },
    {
        id: 8,
        name: "Fresh Lime Soda",
        category: "Drinks",
        price: 59,
        rating: 4.4,
        description: "Refreshing sweet and salty cooler.",
        image: "https://images.unsplash.com/photo-1513558161293-cdab0c4c8b4f?w=600"
    },
    {
        id: 9,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 169,
        rating: 4.7,
        description: "Tomato, basil and mozzarella.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600"
    },
    {
        id: 10,
        name: "White Sauce Pasta",
        category: "Pasta",
        price: 159,
        rating: 4.6,
        description: "Creamy pasta with vegetables.",
        image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0?w=600"
    },
    {
        id: 11,
        name: "Gulab Jamun",
        category: "Dessert",
        price: 69,
        rating: 4.8,
        description: "Soft sweet dumplings in syrup.",
        image: "https://images.unsplash.com/photo-1666190092159-3c6b2?w=600"
    },
    {
        id: 12,
        name: "Mango Smoothie",
        category: "Drinks",
        price: 89,
        rating: 4.7,
        description: "Cool and creamy mango drink.",
        image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600"
    }
];

// LOCAL STORAGE

let cart = JSON.parse(localStorage.getItem("foodhub-cart") || "[]");

let favorites = JSON.parse(
    localStorage.getItem("foodhub-favorites") || "[]"
);

let reviews = JSON.parse(
    localStorage.getItem("foodhub-reviews") || "null"
) || [
    {
        name: "Ananya",
        rating: 5,
        text: "The food looks delicious and the ordering experience is simple!"
    },
    {
        name: "Rahul",
        rating: 5,
        text: "Loved the food variety and the easy-to-use menu."
    },
    {
        name: "Meera",
        rating: 4,
        text: "A colourful website with useful features."
    }
];

let activeCategory = "All";

let currentOrder = JSON.parse(
    localStorage.getItem("foodhub-order") || "nul