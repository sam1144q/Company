// src/components/Navbar.js
import React, { useState, useRef, useLayoutEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { gsap } from 'gsap';
import { HiMenu, HiX } from 'react-icons/hi';
import ncsLogo from '../assets/ncs.png'; // Your imported logo

// --- Reusable Animated NavLink Component (No Changes) ---
const AnimatedNavLink = ({ to, name }) => {
    const underlineRef = useRef(null);
    const handleMouseEnter = () => gsap.to(underlineRef.current, { scaleX: 1, duration: 0.3, ease: 'power2.out' });
    const handleMouseLeave = (isActive) => {
        if (!isActive) {
            gsap.to(underlineRef.current, { scaleX: 0, duration: 0.3, ease: 'power2.in' });
        }
    };
    return (
        <NavLink
            to={to}
            className="relative font-semibold text-gray-700 transition-colors duration-300 hover:text-ncs-blue"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={() => handleMouseLeave(document.location.pathname === to)}
        >
            {({ isActive }) => {
                gsap.set(underlineRef.current, { scaleX: isActive ? 1 : 0 });
                return (
                    <>
                        {name}
                        <span ref={underlineRef} className="absolute bottom-[-6px] left-0 h-[3px] w-full bg-ncs-green origin-left" />
                    </>
                );
            }}
        </NavLink>
    );
};


// --- Main Navbar Component ---
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navContainerRef = useRef(null);
    const mobileMenuRef = useRef(null);

    // GSAP animation for the mobile menu (No Changes)
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set(mobileMenuRef.current, { display: 'none', height: 0, opacity: 0 });
            if (isOpen) {
                gsap.set(mobileMenuRef.current, { display: 'block' });
                gsap.timeline()
                    .to(mobileMenuRef.current, { height: 'auto', opacity: 1, duration: 0.4, ease: 'power3.inOut' })
                    .from('.mobile-link', { y: 20, opacity: 0, duration: 0.3, stagger: 0.05, delay: -0.2 });
            } else {
                gsap.to(mobileMenuRef.current, {
                    height: 0,
                    opacity: 0,
                    duration: 0.4,
                    ease: 'power3.inOut',
                    onComplete: () => gsap.set(mobileMenuRef.current, { display: 'none' })
                });
            }
        }, navContainerRef);
        return () => ctx.revert();
    }, [isOpen]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'About Us', path: '/about' },
    ];

    return (
        <header ref={navContainerRef} className="sticky top-0 z-50 bg-transparent py-2">
            {/* --- THIS IS THE CORRECTED PART FOR GLASSMORPHISM --- */}
            <div
                className="container mx-auto bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20"
            >
                <div className="flex justify-between items-center h-24 px-6">
                    {/* Logo */}
                    <NavLink to="/" className="flex-shrink-0">
                       <img src={ncsLogo} alt="NCS & Co. Logo" className="h-16 w-auto" />
                    </NavLink>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <AnimatedNavLink key={link.name} to={link.path} name={link.name} />
                        ))}
                        <NavLink to="/contact" className="bg-ncs-green text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
                            Get a Quote
                        </NavLink>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 focus:outline-none z-50">
                            {isOpen ? <HiX size={32} /> : <HiMenu size={32} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                ref={mobileMenuRef}
                className="md:hidden absolute top-full left-0 w-full z-40 bg-white shadow-lg"
            >
                <div className="flex flex-col items-center space-y-6 py-8">
                    {navLinks.map((link) => (
                        <NavLink key={link.name} to={link.path} onClick={() => setIsOpen(false)} className="mobile-link text-xl font-semibold text-gray-700">
                            {link.name}
                        </NavLink>
                    ))}
                    <NavLink to="/contact" onClick={() => setIsOpen(false)} className="mobile-link w-3/4 text-center bg-ncs-green text-white font-bold py-3 px-6 rounded-full mt-4">
                        Get a Quote
                    </NavLink>
                </div>
            </div>
        </header>
    );
};

export default Navbar;