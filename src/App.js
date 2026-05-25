import React, { useState } from "react";
import "./style.css";

// Food Card Component
function FoodCard(props) {

  return (

    <div className="food-card">

      <img src={props.image} alt={props.name} />

      <div className="food-info">

        <h3>{props.name}</h3>

        <p>{props.description}</p>

        <h4>₹{props.price}</h4>

        <button onClick={() => props.handleOrder(props.name)}>
          Order Now
        </button>

      </div>

    </div>
  );
}

function App() {

  // States
  const [showForm, setShowForm] = useState(false);

  const [foodName, setFoodName] = useState("");

  const [customerName, setCustomerName] = useState("");

  const [place, setPlace] = useState("");

  const [phone, setPhone] = useState("");

  const [quantity, setQuantity] = useState("");

  const [orderPlaced, setOrderPlaced] = useState(false);

  // Food Data
  const foods = [

    {
      name: "Cheese Burger",
      price: 149,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800",
      description: "Loaded burger with crispy fries and cheese."
    },

    {
      name: "Veg Pizza",
      price: 299,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800",
      description: "Fresh pizza with tasty toppings and cheese."
    },

    {
      name: "White Sauce Pasta",
      price: 199,
      image:
        "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?q=80&w=1200",
      description: "Creamy Italian white sauce pasta."
    },

    {
      name: "French Fries",
      price: 99,
      image:
        "https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=800",
      description: "Crispy golden fries with peri peri seasoning."
    },

    {
      name: "Cold Coffee",
      price: 129,
      image:
        "https://img.magnific.com/premium-photo/plastic-cup-cold-coffee-with-ice-cubes-milk-swirls-top-creating-abstract-design_1308352-46565.jpg?semt=ais_hybrid&w=740&q=80",
      description: "Refreshing cold coffee with ice cream."
    }

  ];

  // Open Order Form
  const handleOrder = (food) => {

    setFoodName(food);

    setShowForm(true);

    setOrderPlaced(false);
  };

  // Submit Order
  const submitOrder = () => {

    if (
      !customerName ||
      !place ||
      !phone ||
      !quantity
    ) {
      alert("Please fill all details.");
      return;
    }

    // Phone validation
    if (phone.length !== 10) {
      alert("Phone number must be exactly 10 digits.");
      return;
    }

    setOrderPlaced(true);

    // Auto close popup after 3 sec
    setTimeout(() => {

      setShowForm(false);

      setOrderPlaced(false);

    }, 3000);

    setCustomerName("");

    setPlace("");

    setPhone("");

    setQuantity("");
  };

  return (

    <div>

      {/* Navbar */}
      <nav className="navbar">

        <h1 className="logo">
          FoodieHub 🍔
        </h1>

        <ul className="nav-links">

          <li><a href="/">Home</a></li>

          <li><a href="#menu">Menu</a></li>

          <li><a href="#about">About</a></li>

          <li><a href="#contact">Contact</a></li>

        </ul>

      </nav>

      {/* Slider */}
      <section className="slider">

        <div className="slider-track">

          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600"
            alt="food1"
          />

          <img
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1600"
            alt="food2"
          />

          <img
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1600"
            alt="food3"
          />

        </div>

        <div className="hero-content">

          <h2>
            Delicious Food Delivered Fast 🍕
          </h2>

          <p>
            Fast Delivery • Fresh Ingredients • Best Quality Food
          </p>

          <button onClick={() => handleOrder("Cheese Burger")}>
            Order Now
          </button>

        </div>

      </section>

      {/* Menu */}
      <section className="menu" id="menu">

        <h2 className="section-title">
          Most Popular Dishes
        </h2>

        <div className="food-container">

          {foods.map((food, index) => (

            <FoodCard
              key={index}
              image={food.image}
              name={food.name}
              description={food.description}
              price={food.price}
              handleOrder={handleOrder}
            />

          ))}

        </div>

      </section>

      {/* Order Form */}
      {showForm && (

        <div className="form-overlay">

          <div className="order-form">

            {!orderPlaced ? (

              <>

                <h2>Place Your Order 🛒</h2>

                <form>

                  <label>Full Name</label>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={customerName}
                    onChange={(e) =>
                      setCustomerName(e.target.value)
                    }
                  />

                  <label>Delivery Address</label>

                  <input
                    type="text"
                    placeholder="Enter delivery address"
                    value={place}
                    onChange={(e) =>
                      setPlace(e.target.value)
                    }
                  />

                  <label>Phone Number</label>

                  <input
                    type="tel"
                    placeholder="Enter 10-digit phone number"
                    value={phone}
                    maxLength="10"
                    onChange={(e) => {

                      const value = e.target.value;

                      // Allow only numbers
                      if (/^\d*$/.test(value)) {
                        setPhone(value);
                      }

                    }}
                  />

                  <label>Select Food Item</label>

                  <select
                    value={foodName}
                    onChange={(e) =>
                      setFoodName(e.target.value)
                    }
                  >

                    {foods.map((food, index) => (

                      <option
                        key={index}
                        value={food.name}
                      >
                        {food.name} - ₹{food.price}
                      </option>

                    ))}

                  </select>

                  <label>Quantity</label>

                  <input
                    type="number"
                    placeholder="Enter quantity"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(e.target.value)
                    }
                  />

                  <div className="cod-box">

                    💵 Cash on Delivery Available Only

                  </div>

                  <div className="total-box">

                    Total Amount: ₹
                    {
                      quantity
                        ?
                        foods.find(
                          (food) =>
                            food.name === foodName
                        )?.price * quantity
                        :
                        0
                    }

                  </div>

                  <div className="form-buttons">

                    <button
                      type="button"
                      onClick={submitOrder}
                    >
                      Place Order
                    </button>

                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={() =>
                        setShowForm(false)
                      }
                    >
                      Cancel
                    </button>

                  </div>

                </form>

              </>

            ) : (

              <div className="success-message">

                <h3>
                  🎉 Order Placed Successfully!
                </h3>

                <p>
                  Your delicious food is being prepared 🍕
                </p>

                <p>
                  Payment Method:
                  {" "}
                  <strong>
                    Cash on Delivery
                  </strong>
                </p>

                <p>
                  Estimated Delivery Time:
                  {" "}
                  30 mins 🚀
                </p>

              </div>

            )}

          </div>

        </div>

      )}

      {/* About */}
      <section className="about" id="about">

        <h2>About FoodieHub</h2>

        <p>
          FoodieHub is a modern online food delivery platform inspired
          by ecommerce and food delivery apps like Zomato and Swiggy.
          We provide delicious meals with fast delivery and premium quality.
        </p>

      </section>

      {/* Contact */}
      <section className="contact" id="contact">

        <h2>Contact Us</h2>

        <p>📧 foodiehub@gmail.com</p>

        <p>📞 +91 98975839XX</p>

        <p>📍 Mumbai, India</p>

      </section>

      {/* Footer */}
      <footer>

        <p>
          © 2026 FoodieHub | Made with ❤️
        </p>

      </footer>

    </div>
  );
}

export default App;