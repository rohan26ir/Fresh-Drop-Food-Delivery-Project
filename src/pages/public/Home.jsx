import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { 
  FaSearch, FaStar, FaTruck, FaLeaf, 
  FaClock, FaQuoteLeft, FaUtensils, FaStore 
} from "react-icons/fa";

const Home = () => {
  // Food categories
  const categories = [
    { name: "Pizza", icon: "🍕" },
    { name: "Burger", icon: "🍔" },
    { name: "Sushi", icon: "🍣" },
    { name: "Pasta", icon: "🍝" },
    { name: "Salad", icon: "🥗" },
    { name: "Dessert", icon: "🍰" },
  ];

  // Featured restaurants (with food images)
  const restaurants = [
    { 
      id: 1, 
      name: "Pizza Palace", 
      cuisine: "Italian", 
      rating: 4.8, 
      deliveryTime: "25‑35 min",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop" 
    },
    { 
      id: 2, 
      name: "Burger House", 
      cuisine: "American", 
      rating: 4.6, 
      deliveryTime: "15‑25 min",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop" 
    },
    { 
      id: 3, 
      name: "Sushi Master", 
      cuisine: "Japanese", 
      rating: 4.9, 
      deliveryTime: "30‑40 min",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop" 
    },
    { 
      id: 4, 
      name: "Pasta Fresca", 
      cuisine: "Italian", 
      rating: 4.7, 
      deliveryTime: "20‑30 min",
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop" 
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50"> 
      {/* Hero Section with Search */}
      <section className="relative bg-gradient-to-r from-green-600 to-green-700 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Fresh food delivered <br className="hidden sm:block" /> to your doorstep
          </h1>
          <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
            Order from the best local restaurants and get your meal in minutes.
          </p>
          {/* Search Bar */}
          <div className="mt-8 max-w-2xl mx-auto flex flex-col sm:flex-row gap-3 bg-white rounded-full p-2 shadow-lg">
            <div className="flex-1 flex items-center px-4 bg-white rounded-full">
              <FaSearch className="text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search for restaurants or dishes..."
                className="w-full py-3 outline-none text-gray-700 rounded-full"
              />
            </div>
            <Button className="bg-green-600 hover:bg-green-700 text-white rounded-full px-8 py-3">
              Search
            </Button>
          </div>
          {/* Delivery badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
            <span className="flex items-center gap-1"><FaTruck /> Free delivery</span>
            <span className="flex items-center gap-1"><FaClock /> 30‑min guarantee</span>
            <span className="flex items-center gap-1"><FaLeaf /> Fresh ingredients</span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-6 pb-2 justify-center flex-wrap">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to="/menu"
                className="flex flex-col items-center min-w-[70px] hover:text-green-600 transition"
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="text-xs mt-1 font-medium">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Popular Restaurants</h2>
            <Link to="/menu" className="text-green-600 hover:underline text-sm font-medium">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {restaurants.map((rest) => (
              <div
                key={rest.id}
                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src={rest.image}
                  alt={rest.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg">{rest.name}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <FaUtensils className="text-green-600" /> {rest.cuisine}
                      </p>
                    </div>
                    <div className="flex items-center bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-bold">
                      <FaStar className="mr-1" /> {rest.rating}
                    </div>
                  </div>
                  <div className="mt-3 flex justify-between text-sm text-gray-600">
                    <span className="flex items-center gap-1"><FaClock /> {rest.deliveryTime}</span>
                    <Link
                      to="/menu"
                      className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 transition"
                    >
                      Order
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-10">How Fresh‑Drop works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center text-2xl text-green-700 mx-auto mb-4">
                <FaStore />
              </div>
              <h3 className="font-semibold">1. Choose a restaurant</h3>
              <p className="text-sm text-gray-500 mt-1">Browse menus from top local spots.</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center text-2xl text-green-700 mx-auto mb-4">
                🍽️
              </div>
              <h3 className="font-semibold">2. Pick your meal</h3>
              <p className="text-sm text-gray-500 mt-1">Select your favourite dishes and customise.</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center text-2xl text-green-700 mx-auto mb-4">
                <FaTruck />
              </div>
              <h3 className="font-semibold">3. Enjoy fast delivery</h3>
              <p className="text-sm text-gray-500 mt-1">Hot food delivered right to your door.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white p-8 rounded-xl shadow-sm text-center">
            <FaQuoteLeft className="text-green-300 text-4xl mx-auto opacity-50" />
            <p className="text-lg text-gray-700 italic mt-4">
              “Fresh‑Drop is a game‑changer! The food is always fresh, delivery is lightning fast, and the variety is amazing. Highly recommended!”
            </p>
            <div className="mt-4 flex justify-center text-yellow-400 text-xl">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <p className="text-gray-600 font-medium mt-2">– Emma, loyal customer</p>
          </div>
        </div>
      </section>

      {/* App Download CTA */}
      <section className="py-12 bg-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">Get the Fresh‑Drop app</h2>
          <p className="mt-2 text-green-100">Order on the go – available for iOS and Android.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
              alt="App Store"
              className="h-12 w-auto"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="h-12 w-auto"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;