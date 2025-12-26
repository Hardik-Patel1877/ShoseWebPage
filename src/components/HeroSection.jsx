import { Button, Card } from "@mui/material";

const HeroSection = () => {
    return (
        <section
            className="relative mx-4 md:mx-10 mt-6 rounded-3xl overflow-hidden min-h-[80vh]"

            style={{
                backgroundImage: "url('https://d2s30hray1l0uq.cloudfront.net/frontend/Sending-brand-message.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >

            <div className="absolute inset-0 bg-[#f5f1e8]/90"></div>


            <div className="relative p-6 md:p-12 min-h-[80vh] flex items-center">
                <div className="grid md:grid-cols-2 gap-10 items-center w-full">

                    <div>
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                            WALKING  WITH <br /> PURPOSE.
                        </h1>

                        <p className="mt-4 text-lg text-gray-700 ">
                            Premium Vegan Sneakers
                        </p>
                    </div>

<div className="flex justify-center md:justify-end">
    <Card className="hero-card" elevation={0}>
        
       
        <div className="image-container">
            <span className="sale-badge">Sale</span>
            <img
                src="https://static.wixstatic.com/media/c837a6_f4b16c06d8b5449c954a72eb34be2b4b~mv2.jpg"
                alt="shoes"
            />
        </div>

        
        <div className="mt-4 px-2">
            <h3 className="text-xl font-bold text-gray-900">Bio Runner</h3>
            <p className="text-md mt-1">
                <del className="text-gray-400 mr-2">$119.00</del>
                <span className="text-blue-600 font-bold">$99.00</span>
            </p>

            <Button
                variant="contained"
                fullWidth
                sx={{ 
                    mt: 3, 
                    py: 1.5, 
                    borderRadius: "12px", 
                    bgcolor: "#1e40af", // Dark blue
                    textTransform: 'none',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    '&:hover': { bgcolor: '#1e3a8a' }
                }}
            >
                ADD TO CART
            </Button>
        </div>
    </Card>
</div>

                </div>
            </div>
        </section>
    );
};

export default HeroSection;
