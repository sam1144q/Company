import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const Hero = () => {
  const headlineRef = useRef(null);
  const subheadlineRef = useRef(null);

  useEffect(() => {
    gsap.from(headlineRef.current, { duration: 1, y: -50, opacity: 0, ease: 'power3.out' });
    gsap.from(subheadlineRef.current, { duration: 1, y: 50, opacity: 0, ease: 'power3.out', delay: 0.5 });
  }, []);

  return (
    <div className="text-center">
      <h1 ref={headlineRef} className="text-4xl font-bold text-ncs-blue">Your Trusted Partner in Financial Excellence</h1>
      <p ref={subheadlineRef} className="mt-4 text-lg">Expert solutions for your financial success.</p>
    </div>
  );
};

export default Hero;