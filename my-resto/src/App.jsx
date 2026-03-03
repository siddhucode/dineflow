import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [message, setMessage] = useState("");

useEffect(() => {
  fetch("/api/menu/")
    .then(res => res.json())
    .then(data => setItems(data))
}, [])

useEffect(() => {
  fetch("http://127.0.0.1:8000/api/test/")
    .then(res => res.json())
    .then(data => setMessage(data.message));
}, []);

  const menuItems = [
    {
      name: "Burger",
      title: "Burger",
      img: "/static/assets/burger.jpg",
      desc: "Juicy beef patty, fresh lettuce, and melted cheese â€” a timeless favorite.",
      price: 120,
    },
    {
      name: "Pasta",
      title: "Pasta",
      img: "/static/assets/pasta.jpg",
      desc: "Rich tomato sauce and parmesan with perfectly cooked pasta.",
      price: 150,
    },
    {
      name: "Pizza",
      title: "Pizza",
      img: "/static/assets/pizza.jpg",
      desc: "Spicy pepperoni slices, golden cheese, and bold seasoning â€” a true classic.",
      price: 200,
    },
    {
      name: "Salad",
      title: "Salad",
      img: "/static/assets/salad.jpg",
      desc: "A refreshing mix of greens, cucumbers, and vinaigrette dressing.",
      price: 90,
    },
    {
      name: "Ice cream",
      title: "Ice cream",
      img: "/static/assets/ice.jpg",
      desc: "Smooth vanilla cream, delicate sweetness, and a silky finish â€” a timeless classic.",
      price: 60,
    },
    {
      name: "Coke",
      title: "Coke",
      img: "/static/assets/coke.jpg",
      desc: "Perfect for sharing or enjoying on the go.",
      price: 40,
    },
  ];

  const getRelatedItems = (item) => {
    if (!item) return [];

    switch (item.name) {
      case "Burger":
        return [
          { name: "Classic Cheeseburger", price: 120 },
          { name: "Bacon Burger", price: 150 },
          { name: "Double Patty Burger", price: 180 },
        ];

      case "Pizza":
        return [
          { name: "Margherita Pizza", price: 200 },
          { name: "Veggie Delight Pizza", price: 220 },
          { name: "BBQ Chicken Pizza", price: 260 },
        ];

      case "Pasta":
        return [
          { name: "White Sauce Pasta", price: 160 },
          { name: "Red Sauce Pasta", price: 150 },
          { name: "Mix Sauce Pasta", price: 170 },
        ];

      case "Salad":
        return [
          { name: "Caesar Salad", price: 110 },
          { name: "Greek Salad", price: 120 },
        ];

      case "Ice cream":
        return [
          { name: "Chocolate Scoop", price: 60 },
          { name: "Strawberry Scoop", price: 60 },
        ];

      case "Coke":
        return [
          { name: "Coke 300ml", price: 40 },
          { name: "Coke 600ml", price: 60 },
        ];

      default:
        return [];
    }
  };

  const relatedItems = getRelatedItems(selectedItem);
const addToCart = (item) => {

  // Your existing cart logic (keep it)
  setCart((prev) => {
    const existing = prev.find((i) => i.name === item.name);
    if (existing) {
      return prev.map((i) =>
        i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i
      );
    }
    return [...prev, { ...item, quantity: 1 }];
  });

  // 🔥 ADD THIS PART
  fetch("http://127.0.0.1:8000/api/order/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      item_name: item.name,
      price: item.price,
      quantity: 1,
      total: item.price
    })
  })
  .then(res => res.json())
  .then(data => console.log("Order saved:", data))
  .catch(err => console.log(err));
};


  const removeFromCart = (name) => {
    setCart((prev) => {
      const item = prev.find((i) => i.name === name);
      if (item.quantity > 1) {
        return prev.map((i) =>
          i.name === name ? { ...i, quantity: i.quantity - 1 } : i
        );
      }
      return prev.filter((i) => i.name !== name);
    });
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <>
      {selectedItem === null ? (
        <>
          <header className="header">
            <h1>Sid Restaurant</h1>
            <nav>
              <ul>
                <li><a href="#hero">Home</a></li>
                <li><a href="#menu">Menu</a></li>
                <li id="cart" onClick={() => setCartOpen(true)}>Cart ({cart.length})</li>
              </ul>
            </nav>
          </header>

          <section className="hero" id="hero">
            <h2>Welcome</h2>
            <p>Experience perfection with every bite.</p><br />
            <button className="btn" onClick={() =>
              document.querySelector("#menu").scrollIntoView({ behavior: "smooth" })
            }>Explore Menu
            </button>
          </section>

          <section id="menu">
            <h2>Our Menu</h2>
            <div className="menu">
              {menuItems.map((item) => (
                <div className="menu-item" key={item.name}>
                  <img src={item.img} alt={item.title} />
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p><br/>

                  <button className="btn" onClick={() => setSelectedItem(item)}>
                    Open
                  </button>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        <>
          <div style={{ padding: "20px" }}>
            <button className="btn" onClick={() => setSelectedItem(null)}>
              Back
            </button><br/><br/>
            <h2>{selectedItem.name}</h2>

            {relatedItems.map((item) => (
              <div
                key={item.name}
                style={{
                  padding: "15px",
                  marginTop: "10px",
                  borderRadius: "8px",
                  background: "#efefef"
                }}
              >
                <strong>{item.name}</strong><br />
                Price: ₹{item.price} <br /><br />
                <button className="btn" onClick={() => addToCart(item)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      <section className="contact" id="contact">
        <h2>Contact Us</h2>
        <h2>{message}</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for reaching out! We'll get back to you soon.");
            e.target.reset();
          }}
        ><br />
          <input size={40} type="text" placeholder="Your Name" required /><br /><br />
          <input size={40} type="email" placeholder="Your Email" required /><br /><br />
          <textarea rows="5" placeholder="Your Message" required></textarea><br /><br />
          <button type="submit" className="btn">Send Message</button>
        </form>
      </section>

      <footer>
        <p>Sid Restaurant</p>
      </footer>

      {cartOpen && (
        <div className="cartModal" onClick={() => setCartOpen(false)}>
          <div className="cart-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setCartOpen(false)}>×</button>
            <h3>Your Cart</h3>

            {cart.map((item) => (
              <div key={item.name} className="cart-item">
                <strong>{item.name}</strong> ₹{item.price} — {item.quantity}
                <button
                  style={{
                    float: "right",
                    padding: "2px 6px",
                    background: "#f8b400",
                    border: "none",
                    borderRadius: "4px",
                    color: "white",
                    cursor: "pointer"
                  }}
                  onClick={() => removeFromCart(item.name)}
                >
                 -
                </button>
              </div>
            ))}

            <p><strong>Total: ₹</strong> {total.toFixed(2)}</p>
          </div>
        </div>
      )}
    </>
  );
}