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
    
    import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  // Har product ke liye ek unique, random image URL banayein
  // 'picsum.photos' ek free service hai jo random images deti hai
  // Hum product ID ka istemal kar rahe hain taaki har product ki image alag ho
  const dynamicImageUrl = `https://picsum.photos/seed/${product._id}/400/300`;

  return (
    <Link to={`/item/${product._id}`} className="bg-white rounded-lg shadow-md overflow-hidden group transition-shadow hover:shadow-xl block">
      <div className="w-full h-48 bg-gray-200">
         <img 
            src={dynamicImageUrl} // <-- Yahan badlav kiya gaya hai
            alt={product.name} 
            className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 truncate group-hover:text-teal-600">{product.name}</h3>
        <p className="text-gray-600 mt-2">
          Rent from <span className="font-bold text-lg text-gray-900">₹{product.pricePerDay}</span>/day
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
