// import React from "react";
// import Navbar from "../components/layout/Navbar.jsx";

// export default function RegisterPage() {
//   return (
//     <div>
     
//       <div className="container mx-auto mt-10">
//         <h1 className="text-2xl font-bold mb-4 text-center">Register Page</h1>
//         {/* Yaha tum form banaoge */}
//         <form className="space-y-4 max-w-md mx-auto">
//           <input
//             type="text"
//             placeholder="Full Name"
//             className="w-full border p-2 rounded"
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             className="w-full border p-2 rounded"
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full border p-2 rounded"
//           />
//           <button
//             type="submit"
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             Register
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import axios from "axios";


export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/auth/register", formData);
      setMessage("✅ Registered successfully!");
      localStorage.setItem("token", data.token);
    } catch (error) {
      setMessage(error.response?.data?.message || "❌ Registration failed.");
    }
  };

  return (
    <div>
    
      <div className="container mx-auto mt-10">
        <h1 className="text-2xl font-bold mb-4 text-center">Register</h1>
        <form className="space-y-4 max-w-md mx-auto" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="w-full border p-2 rounded"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full border p-2 rounded"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            className="w-full border p-2 rounded"
            value={formData.phone}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full border p-2 rounded"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            className="w-full border p-2 rounded"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
          >
            Register
          </button>
        </form>
        {message && <p className="text-center mt-4 text-red-500">{message}</p>}
      </div>
    </div>
  );
}
