import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaLinkedin, FaTwitter } from 'react-icons/fa';
import mem1 from '../assets/Nithesh528-ol1qyp607yk75yy0x6qnhxnfkxnaj5ui31towlebeo.jpg';
import mem2 from '../assets/charan.jpg';
import mem3 from '../assets/tejas.jpg';
import mem4 from '../assets/sumant.jpg'; 


gsap.registerPlugin(ScrollTrigger);

// --- Custom SVG Icons to match your design ---
const MissionIcon = () => (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="30" r="28" stroke="#66ac4c" strokeWidth="3"/>
        <circle cx="30" cy="30" r="16" stroke="#66ac4c" strokeWidth="3"/>
    </svg>
);

const VisionIcon = () => (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
         <circle cx="30" cy="30" r="28" stroke="#66ac4c" strokeWidth="3"/>
        <circle cx="30" cy="30" r="12" fill="#66ac4c"/>
    </svg>
);


// --- Team Member Card (Unchanged) ---
const TeamMemberCard = ({ image, name, title }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        const shadow = card.querySelector('.card-shadow');
        const { left, top, width, height } = card.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;
        const rotateX = gsap.utils.mapRange(0, height, -12, 12, y);
        const rotateY = gsap.utils.mapRange(0, width, 12, -12, x);
        
        gsap.to(card, { rotationX: rotateX, rotationY: rotateY, scale: 1.05, duration: 0.7, ease: 'power3.out' });
        gsap.to(shadow, { x: -rotateY * 0.8, y: rotateX * 0.8, filter: `blur(${Math.abs(rotateX) + Math.abs(rotateY)}px)`, opacity: 0.5, duration: 0.7, ease: 'power3.out' });
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        const shadow = card.querySelector('.card-shadow');
        gsap.to(card, { rotationX: 0, rotationY: 0, scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.5)' });
        gsap.to(shadow, { x: 0, y: 0, filter: 'blur(16px)', opacity: 0.4, duration: 0.7, ease: 'power3.out' });
    };

    return (
        <div ref={cardRef} style={{ transformStyle: 'preserve-3d', willChange: 'transform' }} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
            <div className="card-shadow absolute inset-0 bg-black rounded-2xl" style={{ filter: 'blur(16px)', opacity: 0.4, transform: 'translateZ(-50px)' }}></div>
            <div className="relative text-center rounded-2xl overflow-hidden shadow-xl" style={{ transformStyle: 'preserve-3d' }}>
                <img className="w-full h-80 object-cover" src={image} alt={name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex flex-col justify-end">
                    <h4 className="text-xl font-bold text-white">{name}</h4>
                    <p className="text-ncs-green">{title}</p>
                </div>
            </div>
        </div>
    );
};

// --- NEW: Value Card with "Lift and Shine" Hover Effect ---
const ValueCard = ({ icon, title, children }) => {
    const cardRef = useRef(null);
    const shineAnimation = useRef(null);

    const handleMouseEnter = () => {
        gsap.to(cardRef.current, { 
            scale: 1.03,
            boxShadow: '0px 25px 40px -15px rgba(0,0,0,0.1)',
            duration: 0.4, 
            ease: 'power3.out' 
        });

        const shine = cardRef.current.querySelector('.shine-effect');
        if (shineAnimation.current) shineAnimation.current.kill();
        shineAnimation.current = gsap.fromTo(shine, 
            { xPercent: -150 }, 
            { xPercent: 150, duration: 0.8, ease: 'power2.out' }
        );
    };

    const handleMouseLeave = () => {
        gsap.to(cardRef.current, { 
            scale: 1,
            boxShadow: '0px 10px 15px -3px rgba(0,0,0,0.05)',
            duration: 0.5, 
            ease: 'power3.out' 
        });
    };

    return (
        <div 
            ref={cardRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="relative bg-white/60 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/30 h-full overflow-hidden"
        >
            <div className="shine-effect absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent transform -translate-x-full -skew-x-12 pointer-events-none"></div>
            <div className="mb-4">{icon}</div>
            <h3 className="text-2xl font-bold text-ncs-blue mb-2">{title}</h3>
            <p className="text-gray-500 leading-relaxed">{children}</p>
        </div>
    );
};


const About = () => {
  const component = useRef(null);
  const timelineViewportRef = useRef(null);
  
  const milestones = [
    { year: '2015', title: 'Incorporation', description: 'The journey began with the official incorporation of the firm as NCS & Co.' },
    { year: '2016', title: 'First Office', description: 'Established our presence by starting a new office in the vibrant city of Mangalore.' },
    { year: '2017', title: 'Branch Expansion', description: 'Expanded our reach and commenced a new branch at Karkala to serve a growing client base.' },
    { year: '2018', title: 'New Partnership', description: 'Strengthened our core capabilities with the induction of a dedicated partner for Audit & Assurance.' },
    { year: '2021', title: 'New Service Wing', description: 'Innovated our offerings by launching a Secretarial Practice as a dedicated service wing.' },
    { year: '2023', title: 'Venturing into Mumbai', description: 'Marked a major milestone by venturing into the financial hub of Mumbai.' },
    { year: '2024', title: 'Mumbai Growth', description: 'Continued our strategic expansion within the competitive Mumbai market.' },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
        gsap.from(".header-content > *", { 
            duration: 1, y: 50, opacity: 0, ease: 'power3.out', stagger: 0.2 
        });

        const timelineViewport = timelineViewportRef.current;
        const track = timelineViewport.querySelector('.timeline-track');
        const progress = document.querySelector('.timeline-progress');
        
        gsap.to(track, {
            x: () => -(track.scrollWidth - timelineViewport.clientWidth),
            ease: 'none',
            scrollTrigger: {
                trigger: timelineViewport,
                start: 'center center',
                end: () => `+=${track.scrollWidth - timelineViewport.clientWidth}`,
                scrub: true,
                pin: true,
                invalidateOnRefresh: true,
            }
        });

        gsap.to(progress, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
                trigger: timelineViewport,
                start: 'center center',
                end: () => `+=${track.scrollWidth - timelineViewport.clientWidth}`,
                scrub: true,
            }
        });

    }, component);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={component}>
      {/* Page Header */}
      <section className="relative bg-ncs-blue text-white py-28 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3')" }}>
        <div className="absolute inset-0 bg-ncs-blue/80"></div>
        <div className="container mx-auto px-6 text-center relative z-10 header-content">
          <h1 className="text-4xl md:text-5xl font-extrabold">About NCS & Co.</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto">Discover the dedication, integrity, and financial expertise that have defined our journey and fueled our clients' success.</p>
        </div>
      </section>

      {/* Our Journey Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-ncs-blue">Our Journey</h2>
                <p className="text-gray-600 mt-2">A legacy of excellence and trust.</p>
            </div>
            
            <div className="relative h-1 w-full bg-gray-200">
                <div className="timeline-progress absolute h-full bg-ncs-green origin-left" style={{ transform: 'scaleX(0)' }}></div>
            </div>
            <div ref={timelineViewportRef} className="relative w-full overflow-hidden">
                <div className="absolute inset-0"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle fill='%23d1d5db' cx='12' cy='12' r='1.5'/%3E%3C/svg%3E")`,
                    }}
                ></div>
                <div className="timeline-track flex gap-12 w-max relative z-10 py-8">
                    {milestones.map((milestone, index) => (
                        <div key={index} className="w-[320px] flex-shrink-0 text-center">
                            <h3 className="text-2xl font-bold text-ncs-blue">{milestone.year}</h3>
                            <p className="font-semibold text-ncs-green mt-1">{milestone.title}</p>
                            <p className="text-gray-600 mt-2">{milestone.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-r from-green-50/50 via-gray-50 to-blue-50/50">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-stretch relative z-10">
            <ValueCard icon={<MissionIcon />} title="Our Mission">
                To empower our clients with the financial knowledge and strategic insights they need to achieve their goals. We are committed to delivering personalized, high-quality service with the utmost integrity.
            </ValueCard>
            <ValueCard icon={<VisionIcon />} title="Our Vision">
                To be the most trusted and respected Chartered Accountancy firm, renowned for our professionalism, expertise, and unwavering dedication to our clients' financial well-being.
            </ValueCard>
        </div>
      </section>

      {/* Meet the Team Section */}
      <section className="py-24 bg-white relative">
        <div className="absolute top-0 left-0 w-full opacity-30">
            <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg">
                <path fill="#f3f4f6" d="M0,64L80,80C160,96,320,128,480,128C640,128,800,96,960,85.3C1120,75,1280,85,1360,90.7L1440,96L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"></path>
            </svg>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-ncs-blue">Meet Our Leadership</h2>
            <div className="w-24 h-1 bg-ncs-green mx-auto my-4"></div>
          </div>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12" style={{ perspective: '1500px' }}>
            <TeamMemberCard image={mem1} name="CA. Nithesh Shetty" title="Managing Partner" />
            <TeamMemberCard image={mem2} name="CA. Charan Muchoor" title="Direct Tax Partner" />
            <TeamMemberCard image={mem3} name="CA. Thejas KC" title="Audit & Assurance" />
             <TeamMemberCard image={mem4} name="CA. Sumanth Bangera" title="Indirect Tax Partner" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;