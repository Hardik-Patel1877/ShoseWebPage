import React from 'react';


const CollectionSection = () => {
  const collections = [
    { name: "Active QX", img: "https://static.wixstatic.com/media/c837a6_f4b16c06d8b5449c954a72eb34be2b4b~mv2.jpg" },
    { name: "Kids", img: "https://static.wixstatic.com/media/c837a6_3423c1eeafc24ec99ec1f8d3e6139050~mv2.jpg/v1/fill/w_569,h_567,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Kids.jpg" },
    { name: "Artisanal", img: "https://static.wixstatic.com/media/c837a6_bbafed1bf5fb43c89a68ae5263e4ceda~mv2.jpg/v1/fill/w_569,h_567,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Handmade.jpg" }
  ];

  return (
    <section className="collections-container py-16 px-6">
      

      <div className="flex justify-between items-center mb-10">
        <h2 className="text-2xl tracking-tight uppercase">Shop by Collection</h2>
        <a href="#" className="flex items-center gap-2 font-bold hover:underline">
          VIEW ALL <span>→</span>
        </a>
      </div>

    
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {collections.map((item, index) => (
          <div key={index} className="collection-card group cursor-pointer">
          
            <img src={item.img} alt={item.name} />
            
            <div className="collection-label group-hover:translate-x-1 transition-transform">
              {item.name} <span>→</span>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default CollectionSection;