


const products = [
    {
        id: 1,
        name: "Active JR",
        price: 80,
        salePrice: 64,
        image: "https://static.wixstatic.com/media/c837a6_9e4500e0fa504a0b9cda0a2390b5e9a8~mv2.jpg/v1/fill/w_419,h_419,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_9e4500e0fa504a0b9cda0a2390b5e9a8~mv2.jpg",
        bestSeller: true,
    },
    {
        id: 2,
        name: "Bio Original",
        price: 119,
        image: "https://static.wixstatic.com/media/c837a6_96481ea655134a6789d7fdc909b280d2~mv2.jpg/v1/fill/w_419,h_419,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_96481ea655134a6789d7fdc909b280d2~mv2.jpg",
        bestSeller: true,
    },
    {
        id: 3,
        name: "Bio Perform",
        price: 119,
        salePrice: 99,
        image: "https://static.wixstatic.com/media/c837a6_da34515a9ca049c9b729fa92e5f3e25f~mv2.jpg/v1/fill/w_419,h_419,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_da34515a9ca049c9b729fa92e5f3e25f~mv2.jpg",
        bestSeller: true,
    },
    {
        id: 4,
        name: "Limited DL",
        price: 129,
        image: "https://static.wixstatic.com/media/c837a6_a9b28eeb2641483ab21505b3b575a752~mv2.jpg/v1/fill/w_419,h_419,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_a9b28eeb2641483ab21505b3b575a752~mv2.jpg",
        bestSeller: true,
    },
];


const Seller = () => {
    return (
        <section className="px-4 md:px-10 py-14">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-semibold">OUR BEST SELLERS</h2>
                <button className="text-sm font-medium">VIEW ALL →</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {products.map((item) => (
                    <div key={item.id}>
                        <div className="product-img-box">


                            {item.bestSeller && (
                                <span className="absolute top-4 left-4 bg-white text-blue-600 text-xs px-3 py-1 rounded-full">
                                    Best Seller
                                </span>
                            )}


                            <img
                                src={item.image}
                                alt={item.name}
                                className="product-img"
                            />

                        </div>

                        <div className="mt-4">
                            <h3 className="font-medium">{item.name}</h3>
                            <p className="text-sm mt-1">
                                {item.salePrice ? (
                                    <>
                                        <del className="text-gray-400 mr-2">
                                            ${item.price}.00
                                        </del>
                                        <span className="text-blue-600 font-semibold">
                                            ${item.salePrice}.00
                                        </span>
                                    </>
                                ) : (
                                    <span>${item.price}.00</span>
                                )}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Seller;
