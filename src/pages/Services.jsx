import React, { useState, useLayoutEffect, useRef } from 'react';
import { FaBalanceScale, FaChartLine, FaHandshake, FaFileInvoiceDollar, FaLaptop, FaUserShield } from 'react-icons/fa';
import { gsap } from 'gsap';

// --- Services Data updated with relevant images ---
const services = [
  {
    icon: <FaBalanceScale />,
    title: 'Audit & Assurance',
    description: 'We provide thorough and objective auditing services to enhance the credibility of financial statements for statutory, internal, and tax audit purposes.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2511&auto=format&fit=crop&ixlib=rb-4.0.3',
  },
  {
    icon: <FaChartLine />,
    title: 'Tax Advisory & Compliance',
    description: 'Our experts offer strategic tax planning, GST compliance, and income tax return services to optimize your tax position while ensuring full compliance.',
    image: 'https://images.unsplash.com/photo-1605905182239-e52273b9528b?q=80&w=2532&auto=format&fit=crop&ixlib=rb-4.0.3',
  },
  {
    icon: <FaHandshake />,
    title: 'Business Consulting',
    description: 'From business formation to strategic planning and risk management, we provide expert guidance to help your business navigate challenges and seize opportunities.',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3',
  },
  {
    icon: <FaFileInvoiceDollar />,
    title: 'Accounting & Bookkeeping',
    description: 'Maintain accurate and up-to-date financial records with our professional accounting and bookkeeping services, tailored to your business needs.',
    image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.0.3',
  },
  {
    icon: <FaLaptop />,
    title: 'Corporate Services',
    description: 'We assist with company law matters, ROC filings, and other corporate secretarial services to ensure your business remains compliant with regulations.',
    image: 'https://images.unsplash.com/photo-1586980361136-9f3b1f5165b4?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3',
  },
  {
    icon: <FaUserShield />,
    title: 'Risk Advisory',
    description: 'Identify and mitigate financial and operational risks with our comprehensive risk advisory services, safeguarding your business for the future.',
    image: 'https://images.unsplash.com/photo-1556155092-490a1ba16284?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3',
  },
];

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Default to second item as in screenshot
  const component = useRef(null);
  const contentRef = useRef(null);
  const tabsContainerRef = useRef(null);
  const indicatorRef = useRef(null);

  // Animate the content panel when the activeIndex changes
  useLayoutEffect(() => {
    const q = gsap.utils.selector(contentRef);
    const tl = gsap.timeline();

    tl.to([q(".content-text > *"), q(".content-image")], {
      opacity: 0,
      y: 20,
      stagger: 0.05,
      duration: 0.3,
      ease: 'power2.in'
    })
    .fromTo(q(".content-image"), { opacity: 0, scale: 0.95, y: -20 }, { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.1 })
    .fromTo(q(".content-text > *"), { opacity: 0, y: 20 }, {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: 'power3.out'
    }, "-=0.4");

  }, [activeIndex]);

  // Animate the tab indicator when activeIndex changes
  useLayoutEffect(() => {
    const activeTab = tabsContainerRef.current.children[activeIndex];
    gsap.to(indicatorRef.current, {
        x: activeTab.offsetLeft,
        width: activeTab.offsetWidth,
        duration: 0.5,
        ease: 'power3.inOut'
    });
  }, [activeIndex]);

  const activeService = services[activeIndex];

  return (
    <div ref={component} className="bg-gray-50">
      {/* Page Header */}
      <section className="bg-ncs-blue text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold">Our Services</h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto">From meticulous audits to strategic tax planning, we provide a comprehensive suite of services to ensure your financial health and compliance.</p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          {/* Service Tabs Grid */}
          <div className="relative border-b-2 border-gray-200">
            <div ref={tabsContainerRef} className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4 mb-4">
              {services.map((service, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`service-tab p-4 flex items-center justify-center gap-3 text-base md:text-lg font-semibold transition-colors duration-300
                    ${activeIndex === index ? 'text-ncs-green' : 'text-ncs-blue hover:text-ncs-green'}`}
                >
                  {service.icon}
                  <span>{service.title}</span>
                </button>
              ))}
            </div>
            <div ref={indicatorRef} className="absolute bottom-[-2px] h-1 bg-ncs-green rounded-full"></div>
          </div>

          {/* Service Content Display */}
          <div ref={contentRef} className="mt-16 max-w-6xl mx-auto overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: Text Content */}
              <div className="content-text">
                <div className="text-5xl text-ncs-green mb-5">{activeService.icon}</div>
                <h2 className="text-4xl font-extrabold text-ncs-blue mb-4">{activeService.title}</h2>
                <p className="text-gray-600 text-lg leading-relaxed">{activeService.description}</p>
              </div>
              {/* Right: Image Content */}
              <div className="content-image">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;