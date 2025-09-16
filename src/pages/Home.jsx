import React, { useLayoutEffect, useRef, useState } from 'react';
import { FaPlay, FaArrowRight, FaStarOfLife, FaChevronDown } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import teamDiscussingImg from '../assets/Google_AI_Studio_2025-09-15T05_18_30.287Z.png';
import manPresentingImg from '../assets/menpresenting.341Z.png';
import womanAtComputerImg from '../assets/womntatcomputer.973Z.png';
import serviceGstImg from '../assets/service-gst.jpg';
import serviceValuationImg from '../assets/service-valuation.jpg';
import serviceCfoImg from '../assets/service-cfo.jpg';
// --- This import is correct ---
import video from '../assets/heroveo.mp4'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const aboutImg1 = teamDiscussingImg;
const aboutImg2 = manPresentingImg;

const servicesData = [
    { image: womanAtComputerImg, title: "Audit & Assurance", description: "Rigorous and transparent auditing to ensure regulatory compliance and build stakeholder confidence.", highlighted: false, color: '#023c6c' },
    { image: teamDiscussingImg, title: "Tax Advisory & Compliance", description: "Strategic tax planning and compliance to minimize liabilities and maximize savings.", highlighted: true, color: '#66ac4c' },
    { image: serviceGstImg, title: "GST & Indirect Taxation", description: "Comprehensive support for GST registration, filing, and advisory to ensure seamless indirect tax compliance.", highlighted: false, color: '#023c6c' },
    { image: serviceValuationImg, title: "Business Valuation", description: "Expert valuation services for mergers, acquisitions, and strategic financial planning.", highlighted: true, color: '#66ac4c' },
    { image: serviceCfoImg, title: "Virtual CFO Services", description: "Access high-level financial strategy and management without the cost of a full-time executive.", highlighted: false, color: '#023c6c' },
    { image: manPresentingImg, title: "Corporate Advisory", description: "Expert advice to optimize operations, manage risk, and drive sustainable growth for your enterprise.", highlighted: true, color: '#66ac4c' }
];

const servicesList = [ "Audit & Assurance", "Taxation Services", "GST Compliance", "Corporate Advisory", "Bookkeeping & Accounting" ];

const faqData = [
    { question: "What core services do you offer?", answer: "We offer a comprehensive range of services including Audit & Assurance, Tax Advisory & Compliance, GST & Indirect Taxation, Business Valuation, Virtual CFO Services, and Corporate Advisory." },
    { question: "How can I get started with your services?", answer: "Getting started is easy! Simply contact us through our website or give us a call to schedule a consultation. We'll discuss your needs and tailor a solution that's right for you." },
    { question: "What is your approach to client relationships?", answer: "We believe in building long-term partnerships with our clients based on trust, transparency, and a deep understanding of their business. We are committed to providing personalized and proactive advice." },
    { question: "Do you work with businesses of all sizes?", answer: "Yes, we work with a diverse range of clients, from startups and small businesses to large enterprises across various industries. Our services are scalable to meet your specific needs." }
];


// --- Helper and Reusable components ---

const TickerContent = ({ ariaHidden = false }) => (
  <div className="flex-shrink-0 flex items-center justify-around" aria-hidden={ariaHidden}>
    {servicesList.map((service, index) => ( <React.Fragment key={index}> <span className="mx-8 font-semibold text-lg">{service}</span> <FaStarOfLife className="text-ncs-green" /> </React.Fragment> ))}
    {servicesList.map((service, index) => ( <React.Fragment key={`dup-${index}`}> <span className="mx-8 font-semibold text-lg">{service}</span> <FaStarOfLife className="text-ncs-green" /> </React.Fragment> ))}
  </div>
);

const SkillBar = ({ skill, percentage }) => (
  <div className="skill-bar-item">
    <div className="flex justify-between items-center mb-2">
      <span className="text-base font-medium text-gray-700">{skill}</span>
      <span className="text-base font-bold text-ncs-blue">{percentage}%</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div 
        className="bg-ncs-green h-2 rounded-full skill-bar-progress" 
        style={{ width: 0 }} 
        data-percentage={percentage}
      />
    </div>
  </div>
);

const StatCard = ({ value, label }) => {
    const num = parseInt(value.replace(/\D/g, ''), 10);
    const suffix = value.replace(/[0-9]/g, '');
    
    return (
        <div className="text-center stat-card">
            <h3 
                className="text-4xl font-bold text-ncs-blue stat-value" 
                data-value={num}
                data-suffix={suffix}
            >
                0{suffix}
            </h3>
            <p className="text-gray-500">{label}</p>
        </div>
    );
};

const ServiceCard = ({ image, title, description, highlighted = false }) => (
  <div className={`rounded-lg p-6 h-full flex flex-col ${highlighted ? 'bg-ncs-green text-black' : 'bg-white text-gray-800 border border-gray-200'}`}>
    <img src={image} alt={title} className="w-full h-40 object-cover rounded-md mb-4" />
    <h4 className="text-xl font-bold mb-2">{title}</h4>
    <p className={`text-sm mb-4 flex-grow ${highlighted ? 'text-gray-700' : 'text-gray-600'}`}>{description}</p>
    <a href="/services" className={`font-semibold inline-flex items-center ${highlighted ? 'text-black hover:text-gray-700' : 'text-ncs-blue hover:text-ncs-green'}`}>
      Learn More <FaArrowRight className="ml-2" />
    </a>
  </div>
);

const FAQItem = ({ faq, index, activeFAQ, setActiveFAQ }) => {
    const itemRef = useRef(null);
    const answerRef = useRef(null);
    const isOpen = activeFAQ === index;

    useLayoutEffect(() => {
        const answerEl = answerRef.current;
        const lineEl = itemRef.current.querySelector('.active-line');
        
        gsap.killTweensOf([answerEl, lineEl]);

        if (isOpen) {
            gsap.set(answerEl, { height: 'auto' });
            gsap.from(answerEl, { height: 0, duration: 0.4, ease: 'power2.out' });
            gsap.to(lineEl, { scaleX: 1, duration: 0.4, ease: 'power2.out' });
        } else {
            gsap.to(answerEl, { height: 0, duration: 0.3, ease: 'power2.in' });
            gsap.to(lineEl, { scaleX: 0, duration: 0.3, ease: 'power2.in' });
        }
    }, [isOpen]);

    return (
        <div ref={itemRef} className="border-b border-gray-200 faq-item relative z-10">
            <button
                className="w-full text-left flex justify-between items-center py-6 focus:outline-none"
                onClick={() => setActiveFAQ(isOpen ? null : index)}
            >
                <span className={`text-lg font-medium transition-colors duration-300 ${isOpen ? 'text-ncs-blue' : 'text-gray-800'}`}>
                    {faq.question}
                </span>
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100">
                    <FaChevronDown className={`transform transition-transform duration-300 text-ncs-blue ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </button>
            <div ref={answerRef} className="overflow-hidden" style={{ height: 0 }}>
                <p className="text-gray-600 pb-6 leading-relaxed">
                    {faq.answer}
                </p>
            </div>
            <div className="active-line w-full h-0.5 bg-ncs-green transform scale-x-0 origin-left" />
        </div>
    );
};

const WaveDivider = () => (
    <div className="bg-white">
        <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg">
            <path fill="#f3f4f6" d="M0,64L80,80C160,96,320,128,480,128C640,128,800,96,960,85.3C1120,75,1280,85,1360,90.7L1440,96L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
            <path fill-opacity="0.5" fill="#f3f4f6" d="M0,32L48,53.3C96,75,192,117,288,117.3C384,117,480,75,576,58.7C672,43,768,53,864,80C960,107,1056,149,1152,149.3C1248,149,1344,107,1392,85.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
    </div>
);


// --- Main Home Component ---
const Home = () => {
    const main = useRef();
    const mainHeadingText = "Comprehensive Financial Solutions";
    const [activeFAQ, setActiveFAQ] = useState(1);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            gsap.from(".hero-content > *", { y: 50, opacity: 0, stagger: 0.2, duration: 1, ease: 'power3.out', delay: 0.5 });
            gsap.from(".hero-image", { scale: 1.1, opacity: 0, stagger: 0.2, duration: 1.2, ease: 'power3.out', delay: 1 });
            
            gsap.utils.toArray('.skill-bar-item').forEach(item => {
                const progress = item.querySelector('.skill-bar-progress');
                const percentage = progress.dataset.percentage;
                gsap.to(progress, {
                    scrollTrigger: { 
                        trigger: item, 
                        start: 'top 85%',
                        toggleActions: 'play none none none' 
                    },
                    width: `${percentage}%`,
                    duration: 1.5,
                    ease: 'power3.out',
                });
            });

            gsap.utils.toArray('.stat-card').forEach(card => {
                const valueEl = card.querySelector('.stat-value');
                const endValue = parseInt(valueEl.dataset.value, 10);
                const suffix = valueEl.dataset.suffix || '';
                let counter = { val: 0 };

                gsap.to(counter, {
                    val: endValue,
                    duration: 2.5,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 90%',
                        toggleActions: 'play none none none',
                    },
                    onUpdate: () => {
                        valueEl.textContent = Math.ceil(counter.val) + suffix;
                    },
                });
            });

            ScrollTrigger.matchMedia({
                "(min-width: 768px)": function() {
                    const servicesSection = document.querySelector(".services-section");
                    const cardsTrack = document.querySelector(".cards-track");

                    gsap.from(".services-header-line, .services-headline", {
                        scrollTrigger: { trigger: ".services-section", start: "top 60%" },
                        y: 50, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out"
                    });

                    const horizontalScroll = gsap.to(cardsTrack, {
                        x: () => -(cardsTrack.scrollWidth - window.innerWidth),
                        ease: "none",
                        scrollTrigger: {
                            trigger: ".services-section",
                            pin: true,
                            scrub: 1,
                            end: () => "+=" + (cardsTrack.scrollWidth - window.innerWidth),
                            invalidateOnRefresh: true
                        }
                    });

                     gsap.utils.toArray(".service-card-item").forEach((card, index) => {
                        const cardData = servicesData[index];
                        gsap.to(card, {
                            scrollTrigger: {
                                trigger: card,
                                containerAnimation: horizontalScroll,
                                start: "left center",
                                end: "right center",
                                toggleActions: "play reverse play reverse",
                                onEnter: () => gsap.to(servicesSection, { backgroundColor: cardData.color, duration: 0.5, ease: 'power3.out' }),
                                onEnterBack: () => gsap.to(servicesSection, { backgroundColor: cardData.color, duration: 0.5, ease: 'power3.out' }),
                            },
                            scale: 1.05,
                            duration: 0.4
                        });
                    });
                },
                "(max-width: 767px)": function() {
                    gsap.from(".service-card-item", {
                        scrollTrigger: { trigger: ".services-section", start: "top 70%" },
                        y: 60, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out"
                    });
                }
            });

             const faqSection = document.querySelector('.faq-section');
             gsap.from(faqSection.querySelector('.faq-headline'), {
                 scrollTrigger: { trigger: faqSection, start: 'top 70%' },
                 y: 50, opacity: 0, duration: 0.8, ease: 'power3.out'
             });
             gsap.from('.faq-item', {
                 scrollTrigger: { trigger: faqSection, start: 'top 60%' },
                 y: 40, opacity: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out'
             });

        }, main);

        return () => ctx.revert();
    }, []);

    return (
        <div className="bg-white" ref={main}>
            <main>
                <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-10"></div>
                    <video 
                        // --- THE FIX: Use the imported video variable here ---
                        src={video}
                        autoPlay 
                        loop 
                        muted 
                        className="absolute top-0 left-0 w-full h-full object-cover"
                    ></video>
                    
                    <div className="relative z-20 container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
                        <div className="lg:w-1/2 text-center lg:text-left hero-content">
                            <div className="flex items-center justify-center lg:justify-start font-semibold mb-2 text-ncs-green">
                                <FaPlay className="mr-2" /> Your Partner in Financial Clarity
                            </div>
                            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                                Guiding Your Financial Success with <span className="text-white">Precision & Expertise</span>
                            </h1>
                            <p className="mt-4 max-w-xl mx-auto lg:mx-0 text-gray-200">
                                NCS & Co. provides comprehensive accounting, tax, and advisory services built on a foundation of trust and professional excellence.
                            </p>
                            <div className="mt-8 flex items-center justify-center lg:justify-start space-x-6">
                                <a href="/about" className="bg-ncs-blue text-white font-bold py-3 px-8 rounded-md hover:bg-opacity-90">
                                    Learn More About Us
                                </a>
                                <a href="/services" className="font-bold text-white hover:text-ncs-green">
                                    View All Services
                                </a>
                            </div>
                        </div>
                         <div className="lg:w-1/2 w-full mt-12 lg:mt-0"></div>
                    </div>
                </section>

                <div className="bg-ncs-blue text-white py-4 overflow-x-hidden whitespace-nowrap">
                    <div className="animate-marquee flex">
                        <TickerContent />
                        <TickerContent ariaHidden={true} />
                    </div>
                </div>

                <section className="bg-white py-24 relative overflow-hidden">
                    <div className="absolute inset-0 right-0 w-1/2 opacity-30"
                        style={{
                            backgroundImage: 'radial-gradient(circle at 1px 1px, #023c6c44 1px, transparent 0)',
                            backgroundSize: '2rem 2rem',
                        }}
                    />
                    <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-24 relative z-10">
                        <div className="lg:w-1/2 relative h-[450px] w-full">
                             <img src={aboutImg1} alt="Team collaboration at NCS & Co." className="rounded-2xl shadow-2xl w-4/5 absolute left-0 top-0 object-cover h-[350px]"/>
                             <img src={aboutImg2} alt="Professional meeting" className="rounded-2xl shadow-2xl w-3/5 absolute right-0 bottom-0 border-8 border-white object-cover h-[250px]"/>
                        </div>
                        <div className="lg:w-1/2">
                            <div className="flex items-center text-ncs-blue font-semibold mb-2">
                                <FaPlay className="text-ncs-green mr-2" /> About NCS & Co.
                            </div>
                            <h2 className="text-4xl font-bold text-gray-900">Decades of Dedication & Financial Acumen</h2>
                            <p className="mt-4 text-gray-600 leading-relaxed">
                                NCS & Co. is a distinguished firm of Chartered Accountants, committed to delivering unparalleled, personalized financial solutions.
                            </p>
                            <div className="mt-8 space-y-6">
                                <SkillBar skill="Financial Planning & Strategy" percentage={95} />
                                <SkillBar skill="Tax Optimization" percentage={92} />
                                <SkillBar skill="Regulatory Compliance" percentage={98} />
                            </div>
                            <a href="/about" className="mt-10 inline-block bg-ncs-blue text-white font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-colors">
                                Meet Our Team
                            </a>
                        </div>
                    </div>
                </section>
                
                <WaveDivider />
                
                <section className="py-20 bg-gray-100">
                    <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
                        <StatCard value="500+" label="Clients Served" />
                        <StatCard value="50+" label="Qualified Professionals" />
                        <StatCard value="98%" label="Client Retention Rate" />
                        <StatCard value="20+" label="Years of Experience" />
                    </div>
                </section>

                <section className="services-section bg-ncs-blue py-24 overflow-hidden relative">
                    <svg className="absolute top-0 left-0 w-full h-full opacity-5" width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g fill="#FFFFFF"><circle cx="25" cy="25" r="2.5"/><circle cx="75" cy="75" r="2.5"/><circle cx="25" cy="75" r="2.5"/><circle cx="75" cy="25" r="2.5"/></g></svg>
                    <div className="container mx-auto px-6 text-white relative z-10">
                        <div className="flex items-center font-semibold mb-2 services-header-line">
                            <FaPlay className="text-ncs-green mr-2" /> Our Core Services
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-16 services-headline">
                            {mainHeadingText}
                        </h2>
                    </div>

                    <div className="cards-track flex relative z-10">
                        {servicesData.map((service, index) => (
                            <div key={index} className="service-card-item px-4" style={{ width: '33.33vw', flexShrink: 0 }}>
                                <ServiceCard 
                                    image={service.image} 
                                    title={service.title} 
                                    description={service.description} 
                                    highlighted={service.highlighted}
                                />
                            </div>
                        ))}
                    </div>
                </section>
                
                <section className="bg-white py-24 faq-section">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 faq-headline relative z-10">
                                Your Questions, Answered
                            </h2>
                        </div>
                        <div className="max-w-4xl mx-auto">
                            {faqData.map((faq, index) => (
                                <FAQItem
                                    key={index}
                                    faq={faq}
                                    index={index}
                                    activeFAQ={activeFAQ}
                                    setActiveFAQ={setActiveFAQ}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Home;