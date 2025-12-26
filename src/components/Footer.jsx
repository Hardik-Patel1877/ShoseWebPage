import React from 'react';


const Footer = () => {
  return (

    <footer className="footer-bg pt-14 pb-12 px-8 md:px-20 md:pb-20">
      <div className="max-w-[1400px] mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          
          <div>
            <h4 className="text-xl font-bold mb-6 uppercase">Shop</h4>
            <div className="flex flex-col space-y-3">
              <a href="#" className="footer-link-item">All products</a>
              <a href="#" className="footer-link-item">Best Sellers</a>
              <a href="#" className="footer-link-item">Active QX</a>
              <a href="#" className="footer-link-item">Artisanal</a>
              <a href="#" className="footer-link-item">Kids</a>
              <a href="#" className="footer-link-item">About Us</a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 uppercase">Policies</h4>
            <div className="flex flex-col space-y-3">
              <a href="#" className="footer-link-item">Terms & Conditions</a>
              <a href="#" className="footer-link-item">Privacy Policy</a>
              <a href="#" className="footer-link-item">Shipping Policy</a>
              <a href="#" className="footer-link-item">Refund Policy</a>
              <a href="#" className="footer-link-item">Accessibility Statement</a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 uppercase">Contact</h4>
            <p className="footer-link-item leading-relaxed">
              500 Terry Francine St.<br />
              San Francisco, CA 94158<br />
              123-456-7890<br />
              info@mysite.com
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 uppercase">Social</h4>
            <div className="flex flex-col space-y-3">
              <a href="#" className="footer-link-item">Instagram</a>
              <a href="#" className="footer-link-item">Facebook</a>
              <a href="#" className="footer-link-item">X</a>
              <a href="#" className="footer-link-item">Tik Tok</a>
            </div>
          </div>

          <div className="lg:pl-1">
            <h4 className="text-xl font-bold mb-2 uppercase">Stay in the Loop</h4>
            <p className="text-sm text-gray-300 mb-8">Sign up to receive updates and special offers</p>
            
            <form>
              <div className="email-input-container">
                <label className="text-[11px] text-gray-400 block">Email Address *</label>
                <input type="email" required className="w-full" />
              </div>
              
              <div className="flex items-center gap-3 mt-6 mb-8">
                <input type="checkbox" id="newsletter" className="custom-check" />
                <label htmlFor="newsletter" className="text-[12px] text-gray-200 cursor-pointer">
                  Yes, subscribe me to your newsletter. *
                </label>
              </div>

              <button className="w-full bg-[#47a1f3] hover:bg-blue-500 text-black font-bold py-3 transition uppercase tracking-widest text-sm rounded-sm">
                Sign Up
              </button>
            </form>
          </div>
        </div>

      
        <div className="flex flex-col md:flex-row justify-between items-end mt-24 md:mt-32">
          <h1 className="quenx-text leading-none">QUENX.</h1>
          <div className="text-[12px] text-gray-400 mt-8 md:mt-0 tracking-wide pb-2">
            © 2035 by Quenx. Built on <span className="underline cursor-pointer">Wix Studio</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;