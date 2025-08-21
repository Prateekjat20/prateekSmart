import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white mt-auto">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-bold text-lg mb-4">RentSmart</h3>
                        <p className="text-gray-400">Renting Made Easy. Your one-stop solution for all rental needs in Indore.</p>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4">Explore</h3>
                        <ul className="space-y-2 text-gray-400">
                           <li><Link to="/#categories" className="hover:text-white">Categories</Link></li>
                           <li><Link to="/#products" className="hover:text-white">Products</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4">Company</h3>
                         <ul className="space-y-2 text-gray-400">
                            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-4">Follow Us</h3>
                        {/* Social media links can go here */}
                    </div>
                </div>
                <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} RentSmart. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;