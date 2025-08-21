// import React, { useState, useEffect } from "react";
// import itemService from "../services/itemService";
// import ProductCard from "../components/item/ProductCard";
// import Spinner from "../components/common/Spinner";

// const HomePage = () => {
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchItems = async () => {
//       try {
//         setLoading(true);
//         const data = await itemService.getItems();
//         console.log("API data:", data);

//         // ✅ Fix: Ensure we only set the array
//         if (Array.isArray(data)) {
//           setItems(data);
//         } else if (data.items && Array.isArray(data.items)) {
//           setItems(data.items);
//         } else {
//           setItems([]);
//         }
//       } catch (err) {
//         setError("Failed to fetch products. Please try again later.");
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchItems();
//   }, []);

//   return (
//     <>
//       {/* Hero Section */}
//       <div className="bg-teal-50 py-12 md:py-20">
//         <div className="container mx-auto px-4 text-center">
//           <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
//             Renting Made Easy
//           </h1>
//           <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
//             Find what you need, for as long as you need. Rent furniture,
//             appliances, electronics & more.
//           </p>
//         </div>
//       </div>

//       {/* Product Grid Section */}
//       <div className="bg-gray-50">
//         <div className="container mx-auto px-4 py-12">
//           <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
//             Trending Products
//           </h2>
//           {loading ? (
//             <Spinner />
//           ) : error ? (
//             <p className="text-red-500 text-center">{error}</p>
//           ) : items.length === 0 ? (
//             <p className="text-gray-500 text-center">No products available.</p>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//               {items.map((item) => (
//                 <ProductCard key={item._id} product={item} />
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// export default HomePage;
// import React, { useState, useEffect } from 'react';
// import itemService from '../services/itemService';
// import ProductCard from '../components/item/ProductCard';
// import Spinner from '../components/common/Spinner';
// import { Link } from 'react-router-dom';

// // This can be fetched from an API in the future
// const categories = [
//   { name: 'Furniture', icon: '🛋️' },
//   { name: 'Appliances', icon: '🔌' },
//   { name: 'Electronics', icon: '💻' },
//   { name: 'Bikes', icon: '🚲' },
//   { name: 'Fitness', icon: '🏋️' },
//   { name: 'WFH', icon: '🏢' },
// ];

// const Home = () => {
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     const fetchItems = async () => {
//       try {
//         setLoading(true);
//         const data = await itemService.getItems();
//         setItems(data);
//       } catch (err) {
//         setError('Failed to fetch products. Please try again later.');
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchItems();
//   }, []);

//   return (
//     <>
//       {/* === Hero Banner === */}
//       <div 
//         className="relative bg-cover bg-center rounded-lg overflow-hidden mb-16" 
//         style={{ backgroundImage: "url('https://placehold.co/1200x500/334155/e2e8f0?text=Affordable+Rentals!')" }}
//       >
//         <div className="absolute inset-0 bg-black bg-opacity-40"></div>
//         <div className="relative container mx-auto px-4 py-24 md:py-32 text-white text-left">
//           <h1 className="text-4xl md:text-6xl font-bold mb-4">
//             Affordable beds,<br/> unmatched comfort!
//           </h1>
//           <p className="text-lg md:text-xl mb-8">
//             Choose from our wide range of collections<br/> starting at just Rs. 189/month.
//           </p>
//           <Link to="/items" className="bg-red-600 text-white px-10 py-3 rounded-md font-semibold hover:bg-red-700 transition-colors text-lg">
//             Rent Now
//           </Link>
//         </div>
//       </div>
      
//       {/* === Trending Products Section (Moved Up) === */}
//       <div className="container mx-auto px-4 mb-16">
//         <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">Trending Products</h2>
//         {loading ? (
//           <Spinner />
//         ) : error ? (
//           <p className="text-red-500 text-center">{error}</p>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//             {items.slice(0, 4).map((item) => ( // Show only first 4 items
//               <ProductCard key={item._id} product={item} />
//             ))}
//           </div>
//         )}
//       </div>

//       {/* === Category Browser (Moved Down) === */}
//       <div className="bg-gray-50 py-16 rounded-lg">
//         <div className="container mx-auto px-4">
//           <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">Browse by Category</h2>
//           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
//             {categories.map((category) => (
//               <Link to={`/categories/${category.name.toLowerCase()}`} key={category.name} className="flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer">
//                 <div className="text-4xl mb-3">{category.icon}</div>
//                 <span className="font-semibold text-gray-700">{category.name}</span>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Home;

import React from 'react';
import { useItems } from '../contexts/ItemContext'; // Naya hook import karein
import ProductCard from '../components/item/ProductCard';
import Spinner from '../components/common/Spinner';
import { Link } from 'react-router-dom';

// --- Helper Data (Can be moved to separate files) ---
const categories = [
  { name: 'Furniture', icon: '🛋️' }, { name: 'Appliances', icon: '🔌' },
  { name: 'Electronics', icon: '💻' }, { name: 'Bikes', icon: '🚲' },
  { name: 'Fitness', icon: '🏋️' }, { name: 'WFH', icon: '🏢' },
];
const features = [
    { icon: 'ShieldCheck', title: 'Finest-Quality Products', description: 'Quality matters to you, and us! That\'s why we do a strict quality-check for every product.' },
    { icon: 'Truck', title: 'Free Relocation', description: 'Changing your house or even your city? We\'ll relocate your rented products for free.' },
    { icon: 'RefreshCw', title: 'Easy Return on Delivery', description: 'If you don\'t like the product on delivery, you can return it right away—no questions asked.' },
];
const testimonials = [
    { name: 'Kushal Tiwari', role: 'Software Engineer', image: 'https://placehold.co/100x100/e2e8f0/334155?text=KT', quote: 'Renting from RentSmart was a breeze. The furniture was in excellent condition and delivery was on time.' },
    { name: 'Navin Kumar', role: 'Standup Comedian', image: 'https://placehold.co/100x100/e2e8f0/334155?text=NK', quote: 'As someone who moves a lot, this service is a lifesaver. Highly recommended for hassle-free living.' },
    { name: 'Priya Sharma', role: 'Graphic Designer', image: 'https://placehold.co/100x100/e2e8f0/334155?text=PS', quote: 'I got a great deal on a laptop rental for my freelance work. The process was simple and transparent.' },
    { name: 'Amit Singh', role: 'Student', image: 'https://placehold.co/100x100/e2e8f0/334155?text=AS', quote: 'Perfect for students like me who need items for a short duration without the burden of buying.' },
];

// --- Simple Icon Component ---
const Icon = ({ name, className }) => {
    const icons = {
        ShieldCheck: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
        Truck: <path d="M14 17.5V13H2V7h12v4.5l4-2.5v11l-4-2.5zM2 13h12" />,
        RefreshCw: <path d="M3 2v6h6M21 12A9 9 0 0 0 6.49 4.56l-1.93 1.94M21 22v-6h-6M3 12a9 9 0 0 0 14.51 7.44l1.93-1.94" />,
    };
    return (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>{icons[name]}</svg>);
};


const Home = () => {
  // Local state hata kar seedha context se data lein
  const { featuredItems, loading, error } = useItems();

  return (
    <div className="space-y-16 md:space-y-24">
      {/* === Hero Banner === */}
      <div className="relative bg-cover bg-center rounded-lg overflow-hidden mb-16" style={{ backgroundImage: "url('https://placehold.co/1200x500/334155/e2e8f0?text=Your+Items,+Your+Earnings!')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative container mx-auto px-4 py-24 md:py-32 text-white text-left">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Got items lying around?<br/> Start earning today!</h1>
          <p className="text-lg md:text-xl mb-8">Join our community and turn your unused goods<br/> into a new source of income.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/items" className="bg-red-600 text-white px-10 py-3 rounded-md font-semibold hover:bg-red-700 transition-colors text-lg">Rent Now</Link>
            <Link to="/upload-item" className="bg-white text-teal-600 px-10 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors text-lg">Upload Item</Link>
          </div>
        </div>
      </div>
      
      {/* === Featured Products Section === */}
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Featured Products</h2>
        {loading ? (
          <Spinner />
        ) : error ? (
          <p className="text-red-500 text-center">{error}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredItems.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        )}
      </div>

      {/* === Why Choose Us Section === */}
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">There's more to renting</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {features.map(feature => (<div key={feature.title}><div className="flex justify-center mb-4"><div className="bg-teal-100 p-4 rounded-full"><Icon name={feature.icon} className="h-8 w-8 text-teal-600" /></div></div><h3 className="text-xl font-semibold mb-2">{feature.title}</h3><p className="text-gray-600">{feature.description}</p></div>))}
        </div>
      </div>

      {/* === Happy Customers Section === */}
      <div className="bg-gray-50 py-16 rounded-lg">
          <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Over 1.5 lac happy subscribers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {testimonials.map(testimonial => (<div key={testimonial.name} className="bg-white p-6 rounded-lg shadow-md"><div className="flex items-center mb-4"><img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full mr-4" /><div><h4 className="font-bold text-lg">{testimonial.name}</h4><p className="text-gray-500">{testimonial.role}</p></div></div><p className="text-gray-600 italic">"{testimonial.quote}"</p></div>))}
              </div>
          </div>
      </div>

      {/* === Category Browser === */}
      <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Browse by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {categories.map((category) => (<Link to={`/category/${category.name.toLowerCase()}`} key={category.name} className="flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"><div className="text-4xl mb-3">{category.icon}</div><span className="font-semibold text-gray-700">{category.name}</span></Link>))}
          </div>
        </div>
    </div>
  );
};

export default Home;
