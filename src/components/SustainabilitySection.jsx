import React from 'react';

const SustainabilitySection = () => {
  const reviews = [
    {
      quote: '"Eco-Friendly and Stylish"',
      text: "Use this space to share a testimonial quote about the business, its products or its services. Include a quote from an actual customer to build trust.",
      name: "James Mitchell",
      img: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      quote: '"Ideal for Active Lifestyles"',
      text: "Use this space to share a testimonial quote about the business, its products or its services. Include a quote from an actual customer to build trust.",
      name: "Rebecca Thompson",
      img: "https://static.wixstatic.com/media/c837a6_09a07daa47c244b594d8e9f0efc74aad~mv2.jpg/v1/fill/w_89,h_89,fp_0.52_0.35,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/2.jpg"
    },
    {
      quote: '"My New Daily Essential"',
      text: "Use this space to share a testimonial quote about the business, its products or its services. Include a quote from an actual customer to build trust.",
      name: "Sophia Navarro",
      img: "https://static.wixstatic.com/media/c837a6_2e88af34566d4eb9a0381c63aac25aad~mv2.jpg/v1/fill/w_89,h_89,fp_0.47_0.35,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/3.jpg"
    }
  ];

  return (
    <>
    
      <section className="sustain-bg">
        <div className="sustain-content-wrapper">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <h2 className="sustain-title">STEP INTO <br /> SUSTAINABILITY</h2>
            <div className="flex lg:justify-end">
              <p className="sustain-desc">
                This is the space to introduce visitors to the business or brand. Briefly explain who's behind it, what it does and what makes it unique. Share its core values and what this site has to offer.
              </p>
            </div>
          </div>
        </div>
      </section>


      <section className="testi-wrapper">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="testi-heading text-xl font-bold mb-10 uppercase">
            FIND OUT WHAT PEOPLE ARE SAYING ABOUT QUENX
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((item, index) => (
              <div key={index} className="testi-card">
                <div>
                  <h3 className="testi-quote">{item.quote}</h3>
                  <p className="testi-body">{item.text}</p>
                </div>
                <div className="testi-user mt-6">
                  <img src={item.img} alt={item.name} className="testi-avatar" />
                  <span className="font-bold text-gray-900">{item.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default SustainabilitySection;