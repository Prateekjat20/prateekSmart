    // import React from 'react';
    // import { Link } from 'react-router-dom';
    
    // const ProductCard = ({ product }) => {
    //   // Backend ka URL
    //   const backendUrl = 'http://localhost:5000';
    
    //   // Image ka poora URL banayein
    //   const imageUrl = product.images && product.images.length > 0 
    //     ? `${backendUrl}${product.images[0]}` 
    //     : 'https://placehold.co/400x300/e2e8f0/334155?text=No+Image';
    
    //   return (
    //     <Link to={`/item/${product._id}`} className="bg-white rounded-lg shadow-md overflow-hidden group transition-shadow hover:shadow-xl block">
    //       <div className="w-full h-48 bg-gray-200">
    //          <img 
    //             src={imageUrl} // <-- Yahan badlav kiya gaya hai
    //             alt={product.name} 
    //             className="w-full h-full object-cover"
    //             onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x300/e2e8f0/334155?text=Image+Error'; }}
    //         />
    //       </div>
    //       <div className="p-4">
    //         <h3 className="font-semibold text-gray-800 truncate group-hover:text-teal-600">{product.name}</h3>
    //         <p className="text-gray-600 mt-2">
    //           Rent from <span className="font-bold text-lg text-gray-900">₹{product.pricePerDay}</span>/day
    //         </p>
    //       </div>
    //     </Link>
    //   );
    // };
    
    // export default ProductCard;

    //chnage 1
    
//     import React from 'react';
// import { Link } from 'react-router-dom';

// const ProductCard = ({ product }) => {
//   // Har product ke liye ek unique, random image URL banayein
//   // 'picsum.photos' ek free service hai jo random images deti hai
//   // Hum product ID ka istemal kar rahe hain taaki har product ki image alag ho
//   const dynamicImageUrl = `https://picsum.photos/seed/${product._id}/400/300`;

//   return (
//     <Link to={`/item/${product._id}`} className="bg-white rounded-lg shadow-md overflow-hidden group transition-shadow hover:shadow-xl block">
//       <div className="w-full h-48 bg-gray-200">
//          <img 
//             src={dynamicImageUrl} // <-- Yahan badlav kiya gaya hai
//             alt={product.name} 
//             className="w-full h-full object-cover"
//         />
//       </div>
//       <div className="p-4">
//         <h3 className="font-semibold text-gray-800 truncate group-hover:text-teal-600">{product.name}</h3>
//         <p className="text-gray-600 mt-2">
//           Rent from <span className="font-bold text-lg text-gray-900">₹{product.pricePerDay}</span>/day
//         </p>
//       </div>
//     </Link>
//   );
// };

// export default ProductCard;
// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// // --- Flip Animation CSS ---
// const styles = `
//   .flip-card-container {
//     background-color: transparent;
//     width: 100%;
//     min-height: 380px;
//     perspective: 1000px;
//     cursor: pointer;
//   }

//   .flip-card-inner {
//     position: relative;
//     width: 100%;
//     height: 100%;
//     transition: transform 0.6s;
//     transform-style: preserve-3d;
//   }

//   .flip-card-container.flipped .flip-card-inner {
//     transform: rotateY(180deg);
//   }

//   .flip-card-front,
//   .flip-card-back {
//     position: absolute;
//     width: 100%;
//     height: 100%;
//     -webkit-backface-visibility: hidden; /* Safari */
//     backface-visibility: hidden;
//     border-radius: 0.75rem;
//     box-shadow: 0 4px 12px 0 rgba(0,0,0,0.1);
//     overflow: hidden;
//     display: flex;
//     flex-direction: column;
//   }

//   .flip-card-back {
//     background-color: #1a202c;
//     color: white;
//     transform: rotateY(180deg);
//     justify-content: center;
//     align-items: center;
//     padding: 20px;
//     text-align: center;
//   }
// `;

// const ProductCard = ({ product }) => {
//   const [isFlipped, setIsFlipped] = useState(false);

//   if (!product || !product.user || !product.images || product.images.length === 0) {
//     return null;
//   }

//   const handleFlip = (e) => {
//     const tag = e.target.tagName.toLowerCase();
//     if (tag === "a" || tag === "button") return; // prevent flip when clicking on links/buttons
//     setIsFlipped(!isFlipped);
//   };

//   // 🔄 Auto flip back after 4 seconds
//   useEffect(() => {
//     let timer;
//     if (isFlipped) {
//       timer = setTimeout(() => {
//         setIsFlipped(false);
//       }, 4000); // 4 seconds
//     }
//     return () => clearTimeout(timer);
//   }, [isFlipped]);

//   const formattedAddress = [product.user?.address?.city, product.user?.address?.state]
//     .filter(Boolean)
//     .join(", ");

//   const formatCategory = (cat) =>
//     cat ? cat.replace(/\b\w/g, (c) => c.toUpperCase()) : "";

//   return (
//     <>
//       <style>{styles}</style>
//       <div
//         role="button"
//         tabIndex={0}
//         className={`flip-card-container ${isFlipped ? "flipped" : ""}`}
//         onClick={handleFlip}
//         onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleFlip(e)}
//       >
//         <div className="flip-card-inner">
//           {/* --- Front Side --- */}
//           <div className="flip-card-front bg-white">
//             <div className="w-full h-48 bg-gray-200 flex-shrink-0">
//               <img
//                 src={product.images[0].url}
//                 alt={product.name}
//                 className="w-full h-full object-cover"
//               />
//             </div>
//             <div className="p-4 text-left flex-grow flex flex-col justify-between">
//               <div>
//                 <h3 className="font-bold text-lg truncate">{product.name}</h3>
//                 <p className="text-sm text-gray-500">{formatCategory(product.category)}</p>
//               </div>
//               <div className="mt-2 flex justify-between items-center">
//                 <p className="text-xl font-bold text-gray-800">
//                   ₹{product.price}
//                   <span className="text-xs font-normal text-gray-500">
//                     {product.listingType === "rent" ? "/day" : ""}
//                   </span>
//                 </p>
//                 <p className="text-xs text-teal-500 font-semibold animate-pulse">
//                   Click to Flip
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* --- Back Side --- */}
//           <div className="flip-card-back">
//             <img
//               src={
//                 product.user.avatar?.url ||
//                 `https://ui-avatars.com/api/?name=${encodeURIComponent(
//                   product.user.name
//                 )}&background=0D9488&color=fff`
//               }
//               alt={product.user.name}
//               onError={(e) =>
//                 (e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
//                   product.user.name
//                 )}&background=0D9488&color=fff`)
//               }
//               className="w-24 h-24 rounded-full border-4 border-teal-400 object-cover"
//             />
//             <h4 className="text-xl font-bold mt-3">{product.user.name}</h4>
//             {formattedAddress && (
//               <p className="text-teal-300 text-xs">{formattedAddress}</p>
//             )}
//             {product.user.bio && (
//               <p className="text-sm mt-3 text-gray-300 italic">
//                 "{product.user.bio}"
//               </p>
//             )}
//             <Link
//               to={`/profile/${product.user._id}`}
//               onClick={(e) => e.stopPropagation()}
//               className="mt-4 bg-teal-500 text-white px-4 py-1 rounded-full text-xs hover:bg-teal-600"
//             >
//               View Profile
//             </Link>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default ProductCard;


// src/components/item/ProductCard.jsx

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './ProductCard.css'; // 👈 CSS file ko yahan import karein

const ProductCard = ({ product }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const navigate = useNavigate();

  if (!product || !product.user || !product.images || product.images.length === 0) {
    return null;
  }

  useEffect(() => {
    let timer;
    if (isFlipped) {
      timer = setTimeout(() => setIsFlipped(false), 10000);
    }
    return () => clearTimeout(timer);
  }, [isFlipped]);

  const handleFlip = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsFlipped(true);
  };

  const handleCardClick = () => {
    navigate(`/item/${product._id}`);
  };

  const truncateDescription = (text = '', wordLimit = 15) => {
    if (!text) return '';
    const words = text.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return text;
  };

  const formattedAddress = [product.user?.address?.city, product.user?.address?.state]
    .filter(Boolean)
    .join(', ');

  return (
    <div 
      className={`flip-card-container ${isFlipped ? 'flipped' : ''}`} 
      onClick={handleCardClick}
    >
      <div className="flip-card-inner">
        {/* --- Card ka Saamne ka Hissa --- */}
        <div className="flip-card-front bg-white">
          <div className="w-full h-48 bg-gray-200 flex-shrink-0">
              <img 
                  src={product.images[0].url} 
                  alt={product.name}
                  className="w-full h-full object-cover"
              />
          </div>
          <div className="p-4 text-left flex-grow flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-lg truncate">{product.name}</h3>
              <p className="text-sm text-gray-500 capitalize">{product.category}</p>
              <p className="text-sm text-gray-600 mt-1 h-12 overflow-hidden">
                {truncateDescription(product.description)}
              </p>
            </div>
            <div className="mt-2 flex justify-between items-center">
              <p className="text-xl font-bold text-gray-800">
                ₹{product.price}
                <span className="text-xs font-normal text-gray-500">/{product.listingType === 'rent' ? 'day' : ''}</span>
              </p>
              <button 
                onClick={handleFlip} 
                className="text-xs text-teal-500 font-semibold animate-pulse bg-transparent border-none p-0"
              >
                Click for Details
              </button>
            </div>
          </div>
        </div>

        {/* --- Card ka Peeche ka Hissa --- */}
        <div className="flip-card-back">
          <img 
            src={product.user.avatar?.url || `https://ui-avatars.com/api/?name=${product.user.name.replace(' ', '+')}&background=0D9488&color=fff`} 
            alt={product.user.name}
            className="w-24 h-24 rounded-full border-4 border-teal-400 object-cover"
          />
          <h4 className="text-xl font-bold mt-3">{product.user.name}</h4>
          {formattedAddress && <p className="text-teal-300 text-xs mt-1">{formattedAddress}</p>}
          <p className="text-gray-400 text-sm mt-1">{product.user.phone}</p>
          <p className="text-sm mt-3 text-gray-300 italic">"{product.user.bio}"</p>
          <Link 
            to={`/profile/${product.user._id}`} 
            onClick={(e) => e.stopPropagation()}
            className="mt-4 bg-teal-500 text-white px-4 py-1 rounded-full text-xs hover:bg-teal-600"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;