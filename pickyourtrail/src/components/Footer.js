import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Partner Section */}
        <div className="flex flex-col items-stretch text-center mb-8">
          <span className="text-xl text-white font-bold mb-4">
            Partnered with the best in the industry
          </span>
          <div className="flex gap-4 justify-center items-center flex-wrap">
            <div className="w-full h-full relative">
              <img
                alt="partners-image"
                src="https://images.pickyourtrail.com/images/web_app/homepage/web-min.png?dpr=2&auto=format,compress,enhance&q=75&w=768"
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
            {/* <div className="w-48 h-32 relative">
              <img
                alt="partners-image"
                src="https://images.pickyourtrail.com/images/web_app/homepage/mobile-min.png?dpr=2&auto=format,compress,enhance&q=75&w=768"
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div> */}
          </div>
        </div>
        <div className="w-full h-px bg-gray-300"></div>


        {/* About Section */}
        <div className="flex flex-col md:flex-row items-stretch justify-between gap-8 mb-8">
          <div className="flex flex-col  gap-4">
            <p className="text-sm text-white leading-relaxed">
              Holidaywaale is India's leading online travel company that
              delivers tailor-made international holidays. Holidaywaale aims to
              change the customer experience so they can explore destinations at
              their own pace with completely customized tour packages.
            </p>
            <p className="text-sm text-white leading-relaxed">
              Over the years, we have helped more than 10000+ travellers from
              across 14 countries explore their dream international holiday
              destinations. Holidaywaale has the highest Five-star rating on
              Facebook by travellers, making us a top rated trip planner in
              India.
            </p>
          </div>
          {/* <div className="w-full h-32 relative mx-auto md:mx-0">
            <img
              alt="PickYourTrail.com - Build, Customize and Book personalized vacations!"
              src="https://images.pickyourtrail.com/images/web_app/homepage/footer_logo.gif?w=768&q=75"
              className="w-full h-full object-contain"
              loading="lazy"
            />
          </div> */}
        </div>

         {/* Divider */}
         <div className="w-full h-px bg-gray-300"></div>

        {/* Themed Destinations */}
        <div className="flex flex-col items-stretch mb-8">
          <span className="text-lg text-gray-500 font-semibold mb-4">Themed destinations</span>
          <div className="flex flex-wrap gap-2 text-sm text-blue-500">
            <a href="/packages" title="International Tour Packages" className="text-white">
              International Tour Packages
            </a>
            <span>.</span>
            <a href="/" title="International Honeymoon Packages" className="text-white">
              International Honeymoon Packages
            </a>
            <span>.</span>
            <a href="/" title="International Family Packages" className="text-white">
              International Family Packages
            </a>
            <span>.</span>
            <a href="/" title="International Beach Packages" className="text-white">
              International Beach Packages
            </a>
            <span>.</span>
            <a href="/" title="International Adventure Packages" className="text-white">
              International Adventure Packages
            </a>
            <span>.</span>
            <a href="/" title="Summer Holiday Packages" className="text-white">
              Summer Holiday Packages
            </a>
            <span>.</span>
            <a href="/" title="International Luxury Packages" className="text-white">
              International Luxury Packages
            </a>
            <span>.</span>
            <a href="/" title="International Solo Travel Packages" className="text-white">
              International Solo Travel Packages
            </a>
          </div>
        </div>

         {/* Divider */}
         <div className="w-full h-px bg-gray-300"></div>

        {/* Holiday Destinations */}
        <div className="flex flex-col items-stretch mb-8">
          <span className="text-lg text-gray-500 font-semibold mb-4">Holiday destinations</span>
          <div className="flex flex-wrap gap-2 text-sm text-blue-500">
            <a href="/packages/australia" title="Australia Tour Packages" className="text-white">Australia Tour Packages</a><span>.</span>
            <a href="/packages/europe" title="Europe Tour Packages" className="text-white">Europe Tour Packages</a><span>.</span>
            <a href="/packages/dubai" title="Dubai Tour Packages" className="text-white">Dubai Tour Packages</a><span>.</span>
            <a href="/packages/singapore" title="Singapore Tour Packages" className="text-white">Singapore Tour Packages</a><span>.</span>
            <a href="/packages/thailand" title="Thailand Tour Packages" className="text-white">Thailand Tour Packages</a><span>.</span>
            <a href="/packages/bali" title="Bali Packages" className="text-white">Bali Packages</a><span>.</span>
            <a href="/packages/maldives" title="Maldives Packages" className="text-white">Maldives Packages</a><span>.</span>
            <a href="/packages/seychelles" title="Seychelles Packages" className="text-white">Seychelles Packages</a><span>.</span>
            <a href="/packages/vietnam" title="Vietnam Tour Packages" className="text-white">Vietnam Tour Packages</a><span>.</span>
            <a href="/packages/new-zealand" title="New Zealand Packages" className="text-white">New Zealand Packages</a><span>.</span>
            <a href="/packages/japan" title="Japan Tour Packages" className="text-white">Japan Tour Packages</a><span>.</span>
            <a href="/packages/malaysia" title="Malaysia Packages" className="text-white">Malaysia Packages</a><span>.</span>
            <a href="/packages/south-africa" title="South Africa Packages" className="text-white">South Africa Packages</a><span>.</span>
            <a href="/packages/cambodia" title="Cambodia Packages" className="text-white">Cambodia Packages</a><span>.</span>
            <a href="/packages/sri-lanka" title="Sri Lanka Tour Packages" className="text-white">Sri Lanka Tour Packages</a><span>.</span>
            <a href="/packages/bangkok" title="Bangkok Tour Packages" className="text-white">Bangkok Tour Packages</a><span>.</span>
            <a href="/packages/phuket" title="Phuket Tour Packages" className="text-white">Phuket Tour Packages</a><span>.</span>
            <a href="/packages/krabi" title="Krabi Tour Packages" className="text-white">Krabi Tour Packages</a><span>.</span>
            <a href="/packages/pattaya" title="Pattaya Tour Packages" className="text-white">Pattaya Tour Packages</a><span>.</span>
            <a href="/packages/phi-phi-island" title="Phi Phi Island Tour Packages" className="text-white">Phi Phi Island Tour Packages</a><span>.</span>
            <a href="/packages/usa" title="USA Packages" className="text-white">USA Packages</a><span>.</span>
            <a href="/packages/egypt" title="Egypt Packages" className="text-white">Egypt Packages</a><span>.</span>
            <a href="/packages/azerbaijan" title="Azerbaijan Packages" className="text-white">Azerbaijan Packages</a><span>.</span>
            <a href="/packages/baku" title="Baku Tour Packages" className="text-white">Baku Tour Packages</a>
          </div>
        </div>

         {/* Divider */}
         <div className="w-full h-px bg-gray-300"></div>

        
      <div className="flex flex-col items-stretch mb-8">
        <span className="text-lg text-gray-500 font-semibold mb-4">Europe Specials</span>
        <div className="flex flex-wrap gap-2 text-sm text-white">
          <a href="/packages/france" title="France Tour Packages">France Tour Packages</a><span>.</span>
          <a href="/packages/italy" title="Italy Tour Packages">Italy Tour Packages</a><span>.</span>
          <a href="/packages/austria" title="Austria Tour Packages">Austria Tour Packages</a><span>.</span>
          <a href="/packages/switzerland" title="Switzerland Packages">Switzerland Packages</a><span>.</span>
          <a href="/packages/germany" title="Germany Tour Packages">Germany Tour Packages</a><span>.</span>
          <a href="/packages/greece" title="Greece Packages">Greece Packages</a><span>.</span>
          <a href="/packages/spain" title="Spain Packages">Spain Packages</a><span>.</span>
          <a href="/packages/united-kingdom" title="UK Packages">UK Packages</a><span>.</span>
          <a href="/packages/europe/honeymoon-tour-packages" title="Europe Honeymoon Packages">Europe Honeymoon Packages</a><span>.</span>
          <a href="/packages/turkey" title="Turkey Packages">Turkey Packages</a><span>.</span>
          <a href="/packages/london" title="London Packages">London Packages</a><span>.</span>
          <a href="/packages/croatia" title="Croatia Packages">Croatia Packages</a><span>.</span>
          <a href="/packages/amsterdam" title="Amsterdam Tour Packages">Amsterdam Tour Packages</a><span>.</span>
          <a href="/packages/iceland" title="Iceland Tour Packages">Iceland Tour Packages</a><span>.</span>
          <a href="/packages/paris" title="Paris Tour Packages">Paris Tour Packages</a><span>.</span>
          <a href="/packages/czech-republic" title="Czech Republic Tour Packages">Czech Republic Tour Packages</a>
          <a href="/multi-country/paris-switzerland-italy-combo-packages" title="Paris Switzerland Italy Tour Packages">Paris Switzerland Italy Tour Packages</a><span>.</span>
          <a href="/packages/norway" title="Norway Tour Packages">Norway Tour Packages</a><span>.</span>
          <a href="/packages/finland" title="Finland Tour Packages">Finland Tour Packages</a><span>.</span>
          <a href="/packages/denmark" title="Denmark Tour Packages">Denmark Tour Packages</a><span>.</span>
          <a href="/packages/eastern-europe" title="Eastern Europe Tour Packages">Eastern Europe Tour Packages</a><span>.</span>
          <a href="/packages/central-europe" title="Central Europe Tour Packages">Central Europe Tour Packages</a><span>.</span>
          <a href="/multi-country/prague-vienna-budapest-combo-packages" title="Prague Vienna Budapest Tour Packages">Prague Vienna Budapest Tour Packages</a><span>.</span>
          <a href="/packages/portugal" title="Portugal Tour Packages">Portugal Tour Packages</a><span>.</span>
          <a href="/packages/scandinavia" title="Scandinavia Tour Packages">Scandinavia Tour Packages</a><span>.</span>
          <a href="/multi-country/greece-italy-combo-packages" title="Italy Greece Tour Packages">Italy Greece Tour Packages</a><span>.</span>
          <a href="/packages/istanbul" title="Istanbul Tour Packages">Istanbul Tour Packages</a><span>.</span>
          <a href="/packages/santorini" title="Santorini Tour Packages">Santorini Tour Packages</a><span>.</span>
          <a href="/packages/sweden" title="Sweden Tour Packages">Sweden Tour Packages</a>
        </div>
      </div>

       {/* Divider */}
       <div className="w-full h-px bg-gray-300"></div>

       {/* Honeymoon Packages Section */}
       <div className="flex flex-col items-stretch mb-8">
            <h3 className="text-lg text-gray-500 font-semibold mb-4">Honeymoon Packages</h3>
            <div className="flex flex-wrap gap-2 text-sm text-white">
              <a href="/packages/maldives/honeymoon-tour-packages" title="Maldives Honeymoon Packages">Maldives Honeymoon Packages</a><span>.</span>
              <a href="/packages/dubai/honeymoon-tour-packages" title="Dubai Honeymoon Packages">Dubai Honeymoon Packages</a><span>.</span>
              <a href="/packages/mauritius/honeymoon-tour-packages" title="Mauritius Honeymoon Packages">Mauritius Honeymoon Packages</a>
              <a href="/packages/switzerland/honeymoon-tour-packages" title="Switzerland Honeymoon Packages">Switzerland Honeymoon Packages</a><span>.</span>
              <a href="/packages/greece/honeymoon-tour-packages" title="Greece Honeymoon Packages">Greece Honeymoon Packages</a><span>.</span>
              <a href="/packages/turkey/honeymoon-tour-packages" title="Turkey Honeymoon Packages">Turkey Honeymoon Packages</a><span>.</span>
              <a href="/packages/sri-lanka/honeymoon-tour-packages" title="Sri Lanka Honeymoon Packages">Sri Lanka Honeymoon Packages</a><span>.</span>
              <a href="/packages/bali/honeymoon-tour-packages" title="Bali Honeymoon Packages">Bali Honeymoon Packages</a><span>.</span>
              <a href="/packages/italy/honeymoon-tour-packages" title="Italy Honeymoon Packages">Italy Honeymoon Packages</a><span>.</span>
              <a href="/packages/spain/honeymoon-tour-packages" title="Spain Honeymoon Packages">Spain Honeymoon Packages</a><span>.</span>
              <a href="/packages/seychelles/honeymoon-tour-packages" title="Seychelles Honeymoon Packages">Seychelles Honeymoon Packages</a><span>.</span>
              <a href="/packages/thailand/honeymoon-tour-packages" title="Thailand Honeymoon Packages">Thailand Honeymoon Packages</a><span>.</span>
              <a href="/packages/singapore/honeymoon-tour-packages" title="Singapore Honeymoon Packages">Singapore Honeymoon Packages</a><span>.</span>
              <a href="/packages/france/honeymoon-tour-packages" title="France Honeymoon Packages">France Honeymoon Packages</a><span>.</span>
              <a href="/packages/paris/honeymoon-tour-packages" title="Paris Honeymoon Packages">Paris Honeymoon Packages</a><span>.</span>
              <a href="/packages/iceland/honeymoon-tour-packages" title="Iceland Honeymoon Packages">Iceland Honeymoon Packages</a><span>.</span>
              <a href="/packages/vietnam/honeymoon-tour-packages" title="Vietnam Honeymoon Packages">Vietnam Honeymoon Packages</a><span>.</span>
              <a href="/packages/phuket/honeymoon-tour-packages" title="Phuket Honeymoon Packages">Phuket Honeymoon Packages</a><span>.</span>
              <a href="/packages/bangkok/honeymoon-tour-packages" title="Bangkok Honeymoon Packages">Bangkok Honeymoon Packages</a><span>.</span>
            </div>
          </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-300"></div>
{/* Packages from Departure City Section */}
        <div className="flex flex-col items-stretch mb-8">
            <h3 className="text-lg text-gray-500 font-semibold mb-4">Packages from Departure City</h3>
            <div className="flex flex-wrap gap-2 text-sm text-white">
              <a href="/" title="International Tour Packages from Bangalore">International Tour Packages from Bangalore</a><span>.</span>
              <a href="/" title="International Tour Packages from Kolkata">International Tour Packages from Kolkata</a><span>.</span>
              <a href="/" title="International Tour Packages from Chennai">International Tour Packages from Chennai</a><span>.</span>
              <a href="/" title="International Tour Packages from Ahmedabad">International Tour Packages from Ahmedabad</a><span>.</span>
              <a href="/" title="International Tour Packages from Kochi">International Tour Packages from Kochi</a><span>.</span>
              <a href="/" title="International Tour Packages from Delhi">International Tour Packages from Delhi</a><span>.</span>
              <a href="/" title="International Tour Packages from Hyderabad">International Tour Packages from Hyderabad</a><span>.</span>
              <a href="/" title="International Tour Packages from Surat">International Tour Packages from Surat</a><span>.</span>
              <a href="/" title="International Tour Packages from Mumbai">International Tour Packages from Mumbai</a><span>.</span>
            </div>
          </div>

          <div className="w-full h-px bg-gray-300"></div>

          {/* International Travel Deals Section */}
          <div className="flex flex-col items-stretch mb-8">
            <h3 className="text-lg text-gray-500 font-semibold mb-4">International Travel Deals</h3>
            <div className="flex flex-wrap gap-2 text-sm text-white ">
              <a href="/" title="International Tour Packages Under 30000">International Tour Packages Under 30000</a><span>.</span>
              <a href="/" title="International Trip Under 50000">International Trip Under 50000</a><span>.</span>
              <a href="/" title="International Tour Packages Under 40000">International Tour Packages Under 40000</a><span>.</span>
              <a href="/" title="International Trip Under 75K">International Trip Under 75K</a><span>.</span>
              <a href="/" title="International Honeymoon Packages Under 50000">International Honeymoon Packages Under 50000</a><span>.</span>
              <a href="/" title="International Honeymoon Packages Under 1 lakhs">International Honeymoon Packages Under 1 lakhs</a><span>.</span>
              <a href="/" title="Honeymoon Packages Under 2 Lakhs">Honeymoon Packages Under 2 Lakhs</a><span>.</span>
            </div>
          </div>
          <div className="w-full h-px bg-gray-300"></div>
          
          <div className="flex flex-col items-stretch mb-8">
          <span className="text-lg text-gray-500 font-semibold mb-4">Combo Packages</span>
          <div className="flex flex-wrap gap-2 text-sm text-white">
            <a href="/" >Bali Thailand Tour Packages</a>
            <span>.</span>
            <a href="/" >Singapore Bali Packages</a>
            <span>.</span>
            <a href="/" >Malaysia and Bali Packages</a>
            <span>.</span>
            <a href="/" >Singapore Malaysia and Bali Packages</a>
            <span>.</span>
            <a href="/" >Singapore Malaysia Thailand Tour Packages</a>
            <span>.</span>
            <a href="/" >Singapore Bali Thailand Tour Packages</a>
            <span>.</span>
            <a href="/" >Singapore Malaysia Tour Packages</a>
            <span>.</span>
            <a href="/" >Bali and Vietnam Packages</a>
            <span>.</span>
            <a href="/" >Vietnam Cambodia Packages</a>
            <span>.</span>
            <a href="/" >Vietnam and Singapore Packages</a>
            <span>.</span>
            <a href="/" >Thailand and Vietnam Tour Packages</a>
            <span>.</span>
            <a href="/" >Thailand Malaysia Tour Packages</a>
            <span>.</span>
            <a href="/" >Spain and Greece Vacation Packages</a>
            <span>.</span>
            <a href="/" >Singapore Thailand Tour Packages</a>
            <span>.</span>
            <a href="/" >Bangkok Pattaya Packages</a>
            <span>.</span>
            <a href="/" >Bangkok Phuket Packages</a>
            <span>.</span>
            <a href="/" >Phuket Krabi Packages</a>
            <span>.</span>
            <a href="/" >Phuket Pattaya Packages</a>
            <span>.</span>
            <a href="/" >Krabi Phi Phi Island Packages</a>
            <span>.</span>
            <a href="/" >Bangkok Pattaya Phuket Packages</a>
            <span>.</span>
            <a href="/" >Paris Barcelona Vacation Packages</a>
          </div>
        </div>
        
        <div className="w-full h-px bg-gray-300"></div>
         
        <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          
          <div>
            <span className="text-xl text-gray-500 font-bold">HolidayWaale</span>
            <div className="mt-2 text-white">
              <a href="/about-us" target="_blank" title="About Us" className="block text-lg">About Us</a>
              <a href="/careers" target="_blank" title="Careers" className="block text-lg">Careers</a>
              <a href="/blog/" target="_blank" title="Blog" className="block text-lg">Blog</a>
              <a href="/testimonials" target="_blank" title="Testimonials" className="block text-lg">Testimonials</a>
              <a href="/" target="_blank" title="Visa" className="block text-lg">Visa</a>
              <a href="/press" target="_blank" title="Press" className="block text-lg">Press</a>
            </div>
          </div>

          <div>
            <span className="text-xl text-gray-500 font-bold">Policy</span>
            <div className="mt-2 text-white">
              <a href="/faq" target="_blank" title="Frequently asked questions" className="block text-lg">Frequently asked questions</a>
              <a href="/terms-and-conditions" target="_blank" title="Terms & Conditions" className="block text-lg">Terms & Conditions</a>
              <a href="/privacy-policy" target="_blank" title="Privacy" className="block text-lg">Privacy</a>
              <a href="/cancellation-policy" target="_blank" title="Cancellations" className="block text-lg">Cancellations</a>
              <a href="/all" target="_blank" title="Sitemap" className="block text-lg">Sitemap</a>
              <a href="/contact-us" target="_blank" title="Contact Us" className="block text-lg">Contact Us</a>
            </div>
          </div>

        <div>
           <span className="text-xl text-gray-500 font-bold">Talk to us</span>
          <div className="mt-2 text-white">
             <a href="mailto:holidaywaale@gmail.com" target="_blank" title="holidaywaale@gmail.com" className="block text-lg flex items-center space-x-2">
             <svg width="1em" height="1em" viewBox="0 0 16 16" fill="#fff" className="w-5 h-5"><path fillRule="evenodd" d="M2.3 3.6c.274-.364.71-.6 1.2-.6h9c.49 0 .926.236 1.2.6L8 7.875 2.3 3.6zM2 4.625V11.5A1.5 1.5 0 003.5 13h9a1.5 1.5 0 001.5-1.5V4.625L8.3 8.9a.5.5 0 01-.6 0L2 4.625zM3.5 2A2.5 2.5 0 001 4.5v7A2.5 2.5 0 003.5 14h9a2.5 2.5 0 002.5-2.5v-7A2.5 2.5 0 0012.5 2h-9z" clipRule="evenodd"></path></svg>
              <span>holidaywaale@gmail.com</span>
              </a>
             <a href="tel:+91-9252128783 " target="_blank" title="+91-9252128783 " className="block text-lg flex items-center space-x-2">
          <svg width="1em" height="1em" viewBox="0 0 16 16" fill="#fff" className="w-5 h-5"><path fillRule="evenodd" d="M2.878 1.665a1.5 1.5 0 012.206.092L6.66 3.62a1.5 1.5 0 01.127 1.764l-.559.894c-.096.154-.09.321-.013.437.517.786 1.71 2.323 3.521 3.138a.425.425 0 00.408-.05l.524-.35a1.5 1.5 0 011.664 0l1.82 1.214c.567.378.764 1.12.46 1.729-.78 1.557-2.56 2.5-4.288 1.883-4.131-1.477-7.08-4.301-8.717-7.867-.71-1.548-.189-3.287.952-4.428l.319-.32zm1.442.738a.5.5 0 00-.735-.031l-.32.32c-.91.91-1.249 2.214-.749 3.303 1.524 3.32 4.267 5.956 8.144 7.342 1.166.417 2.461-.198 3.057-1.389a.351.351 0 00-.12-.449l-1.82-1.213a.5.5 0 00-.554 0l-.525.35c-.39.26-.907.339-1.372.13-2.068-.931-3.39-2.656-3.946-3.5a1.401 1.401 0 010-1.518l.56-.894a.5.5 0 00-.043-.588L4.32 2.403z" clipRule="evenodd"></path></svg>
           <span> +91-9252128783 </span>
           </a>
          <a href="https://wa.me/+91-9252128783 " target="_blank" title="++91-9252128783 " className="block text-lg flex items-center space-x-2">
         <svg width="1em" height="1em" viewBox="0 0 16 16" fill="#fff" className="w-5 h-5"><path fillRule="evenodd" d="M2 8a6 6 0 112.97 5.18.5.5 0 00-.387-.051l-2.352.65.672-2.299a.5.5 0 00-.052-.397A5.97 5.97 0 012 8zm6-7a7 7 0 00-6.117 10.405L1.02 14.36a.5.5 0 00.613.622l3.017-.834A7 7 0 108 1zm1.202 8.335l.261-.227a.498.498 0 01.6-.042l.641.419c.03.02.057.041.082.066l.068.068a.505.505 0 01-.042.75l-.54.434a.817.817 0 01-.623.19 5.138 5.138 0 01-2.903-1.48C5.684 8.446 5.213 7.125 5.03 6.444a.888.888 0 01.197-.806l.392-.461a.498.498 0 01.758-.003l.37.429.393.467c.19.226.142.57-.103.734a.444.444 0 00-.18.526c.21.553.754 1.647 1.885 2.097.157.063.333.02.461-.09z" clipRule="evenodd"></path></svg>
        <span>+91-9252128783</span>
       </a>
    <a href="mailto:holidaywaale@gmail.com" target="_blank" title="holidaywaale@gmail.com" className="block text-lg flex items-center space-x-2">
        <svg width="1em" height="1em" viewBox="0 0 16 16" fill="#fff"><path fillRule="evenodd" d="M2.3 3.6c.274-.364.71-.6 1.2-.6h9c.49 0 .926.236 1.2.6L8 7.875 2.3 3.6zM2 4.625V11.5A1.5 1.5 0 003.5 13h9a1.5 1.5 0 001.5-1.5V4.625L8.3 8.9a.5.5 0 01-.6 0L2 4.625zM3.5 2A2.5 2.5 0 001 4.5v7A2.5 2.5 0 003.5 14h9a2.5 2.5 0 002.5-2.5v-7A2.5 2.5 0 0012.5 2h-9z" clipRule="evenodd"></path></svg>
        <span>holidaywaale@gmail.com</span></a>
  </div>
</div>

  <div>
  <span className="text-xl text-gray-500 font-bold">Social</span>
  <div className="mt-2 text-white">
    <a href="/" target="_blank" title="Facebook" className="flex items-center space-x-2">
      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="#fff">
        <path fillRule="evenodd" d="M8 7c0-3.352 2.648-6 6-6h3a1 1 0 011 1v4a1 1 0 01-1 1h-3v2h3a1 1 0 01.97 1.242l-1 4A1 1 0 0116 15h-2v6a1 1 0 01-1 1H9a1 1 0 01-1-1v-6H6a1 1 0 01-1-1v-4a1 1 0 011-1h2V7zm6-4c-2.248 0-4 1.752-4 4v3a1 1 0 01-1 1H7v2h2a1 1 0 011 1v6h2v-6a1 1 0 011-1h2.22l.5-2H13a1 1 0 01-1-1V7c0-.527.18-1.044.568-1.432C12.956 5.18 13.473 5 14 5h2V3h-2z" clipRule="evenodd"></path>
      </svg>
      <span>Facebook</span>
    </a>
    <a href="/" target="_blank" title="Twitter" className="flex items-center space-x-2 mt-2">
      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="#fff">
        <path fillRule="evenodd" d="M19.465 4.253a8.445 8.445 0 001.97-1.025 1 1 0 011.542 1.039c-.29 1.325-1.004 2.528-1.886 3.482v.375c0 5.47-2.672 9.472-6.517 11.468-3.817 1.981-8.692 1.936-13.051-.433a1 1 0 01.516-1.878 9.688 9.688 0 004.196-.77c-1.277-.806-2.212-1.752-2.873-2.772-.926-1.43-1.275-2.946-1.338-4.304-.063-1.354.157-2.571.387-3.443.131-.495.284-.995.496-1.463a1 1 0 011.715-.182c1.528 2.064 3.825 3.363 6.38 3.571.035-1.382.608-2.68 1.8-3.646 1.893-1.723 4.8-1.663 6.663-.019zM4.24 6.933c-.15.68-.26 1.516-.22 2.409.051 1.086.327 2.239 1.02 3.31.69 1.065 1.833 2.112 3.721 2.933a1 1 0 01.148 1.755 12.089 12.089 0 01-2.9 1.387c2.726.595 5.424.241 7.643-.91 3.155-1.638 5.438-4.938 5.438-9.693v-.781a1 1 0 01.3-.715c.118-.115.232-.235.34-.358-.096.029-.193.057-.291.083a1 1 0 01-1.016-.314c-1.094-1.27-3.08-1.393-4.29-.274a1.032 1.032 0 01-.055.047C13.33 6.412 13 7.185 13 8.054v.89a1 1 0 01-.973 1 10.76 10.76 0 01-7.786-3.011z" clipRule="evenodd"></path>
      </svg>
      <span>Twitter</span>
    </a>
    <a href="/" target="_blank" title="Instagram" className="flex items-center space-x-2 mt-2">
      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="#fff">
        <path fillRule="evenodd" d="M7.5 4A3.502 3.502 0 004 7.5v9C4 18.432 5.568 20 7.5 20h9c1.932 0 3.5-1.568 3.5-3.5v-9C20 5.568 18.432 4 16.5 4h-9zM2 7.5C2 4.464 4.464 2 7.5 2h9C19.536 2 22 4.464 22 7.5v9c0 3.036-2.464 5.5-5.5 5.5h-9A5.502 5.502 0 012 16.5v-9zm10.434 1.533a2.826 2.826 0 00-.866 0l-.007.002a2.99 2.99 0 00-2.527 3.402v.005a2.992 2.992 0 003.408 2.525 2.992 2.992 0 002.526-3.405 3.01 3.01 0 00-2.53-2.528h-.004zm.302-1.977a4.825 4.825 0 00-1.468 0 4.99 4.99 0 00-4.212 5.677 4.992 4.992 0 005.675 4.213 4.992 4.992 0 004.216-5.675l-.001-.003a5.01 5.01 0 00-4.21-4.212zM17 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"></path>
      </svg>
      <span>Instagram</span>
    </a>
    <a href="/" target="_blank" title="LinkedIn" className="flex items-center space-x-2 mt-2">
      <svg width="1em" height="1em" viewBox="0 0 16 16" fill="#fff">
        <path fillRule="evenodd" d="M4 2.5a.5.5 0 11-1 0 .5.5 0 011 0zm1 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm-3 3a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v8a.5.5 0 01-.5.5h-2a.5.5 0 01-.5-.5v-8zM3 6v7h1V6H3zm3-.5a.5.5 0 01.5-.5h2a.5.5 0 01.498.452A3.329 3.329 0 0114 8.328V13.5a.5.5 0 01-.5.5h-2a.5.5 0 01-.5-.5v-4a1 1 0 10-2 0v4a.5.5 0 01-.5.5h-2a.5.5 0 01-.5-.5v-8zM8 6H7v7h1V9.5a2 2 0 114 0V13h1V8.328a2.328 2.328 0 00-3.975-1.646l-.171.172A.5.5 0 018 6.5V6z" clipRule="evenodd"></path>
      </svg>
      <span>LinkedIn</span>
    </a>
    <a href="/" target="_blank" title="Youtube" className="flex items-center space-x-2 mt-2">
      <svg width="1em" height="1em" viewBox="0 0 16 16" fill="#fff">
        <path fillRule="evenodd" d="M8.492 2.135a3.72 3.72 0 015.346-.005c1.543 1.511 1.529 4.026.08 5.593l-.008.009c-.778.8-2.398 2.458-2.398 2.458-1.716 1.363-4.115.944-5.412-.78a.5.5 0 01.8-.602c.98 1.304 2.728 1.58 3.966.618l2.322-2.387c1.098-1.192 1.084-3.088-.053-4.198l-.01-.009a2.72 2.72 0 00-3.916 0L8.067 4.005a.5.5 0 01-.717-.697l1.142-1.173zM9.9 6.59C8.603 4.866 6.204 4.447 4.488 5.81c0 0-1.62 1.659-2.398 2.458l-.008.01c-1.449 1.566-1.463 4.08.08 5.592a3.72 3.72 0 005.346-.005l1.142-1.173a.5.5 0 00-.717-.697L6.79 13.168a2.72 2.72 0 01-3.917 0l-.009-.01c-1.137-1.11-1.152-3.005-.053-4.197l2.322-2.387c1.238-.962 2.986-.686 3.966.618a.5.5 0 10.8-.601z" clipRule="evenodd"></path>
      </svg>
      <span>Youtube</span>
    </a>
  </div>
</div>


</div>
</div>


</div>

      
      

    </footer>
  );
};

export default Footer;
