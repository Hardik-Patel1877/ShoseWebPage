import React from 'react';

const KidsCollection = () => {
    return (
        <section className="kids-section">


            <div className="kids-content">
                <h1>
                    KIDS COLLECTION <br />
                    20% OFF SALE
                </h1>
                <p>Exclusive, one-time offer</p>

                <button className="bg-[#1e40af] text-white px-10 py-3 rounded-md font-bold text-sm tracking-widest hover:bg-blue-700 transition-all uppercase">
                    Shop Now
                </button>
            </div>


            <div className="kids-image-container">
                <img
                    src="https://static.wixstatic.com/media/c837a6_6fdee1f4ad5943009a8f74d6d286c71a~mv2.jpg/v1/fill/w_860,h_860,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Kids%20Sale.jpg"
                    alt="Kids Sneakers"
                />
            </div>

        </section>
    );
};

export default KidsCollection;