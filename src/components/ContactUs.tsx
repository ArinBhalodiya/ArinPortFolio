// import React, { useState } from 'react';
// import heroImage from '../assets/images/arin.jpeg';
// import CommonButton from '../assets/Common/CommonBtn';
// import WaveHi from '../assets/Common/WaveHi';
// const inputClass = `
//   w-full px-6 py-2
//   text-gray-900 placeholder-gray-400
//   border border-gray-300 rounded-xl
//   focus:border-indigo-700 focus:ring-2 focus:ring-indigo-200
//   outline-none transition shadow-sm hover:shadow-md
// `;

// const ContactUs = () => {
//     const [message, setMessage] = useState('');
//   return (
//     <section className="relative bg-white py-20 lg:py-32">
//       <div className="max-w-7xl mx-auto px-6 lg:px-8">

//         {/* CENTER THE WHOLE BLOCK */}
//         <div className="flex justify-center">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-5 items-center">

// {/* LEFT: Image Card */}
// <div className="flex justify-center">
//   {/* outer wrapper: relative & overflow visible so bubble can sit outside rounded image */}
//   <div className="relative w-full max-w-[340px] lg:h-[calc(75vh-75px)]">
//     {/* clipped rounded image box */}
//     <div className="rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
//       <img
//         src={heroImage}
//         alt="Arin Bhalodiya"
//         className="w-full h-full object-cover object-center"
//         loading="lazy"
//       />
//     </div>

//     {/* WaveHi placed absolutely relative to the outer wrapper (so it's not clipped) */}
//     <div className="absolute -bottom-6 -left-6 z-20 pointer-events-none">
//       <WaveHi size={84} handSize={44} bgColor="#5B6CF8" handColor="white" hiColor="white" />
//     </div>
//   </div>
// </div>

//             {/* RIGHT: Content & Form */}
//             <div className="space-y-10 lg:space-y-12">

//               <h2 className="text-5xl md:text-6xl lg:text-7xl font-antonio font-bold tracking-tight leading-none text-gray-900">
//                 LET&apos;S WORK TOGETHER
//               </h2>

//               <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-inter max-w-2xl">
//                 Let&apos;s build something impactful together—whether it&apos;s your brand,
//                 your website, or your next big idea.
//               </p>

//               <form className="space-y-4 font-inter">

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-indigo-700 mb-2">
//                       Name
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Your Name"
// className={inputClass}                 />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-indigo-700 mb-2">
//                       Email
//                     </label>
//                     <input
//                       type="email"
//                       placeholder="your@email.com"
//   className={inputClass}                   />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-indigo-700 mb-2">
//                     Service Needed?
//                   </label>
//                   <select
//   className={inputClass}               >
//                     <option>Select...</option>
//                     <option>Branding</option>
//                     <option>Web Design</option>
//                     <option>Development</option>
//                     <option>Marketing</option>
//                     <option>Other</option>
//                   </select>
//                 </div>

// <div>
//   <label className="block text-sm font-medium text-indigo-700 mb-2">
//     What Can I Help You With?
//   </label>
//   <textarea
//     rows={5}
//     placeholder="Hello, I'd like to enquire about..."
//     maxLength={500}
//     value={message}                  // controlled textarea
//     onChange={(e) => setMessage(e.target.value)} // update state
//     className="w-full px-6 py-2
//                text-gray-900 placeholder-gray-400
//                border border-gray-300 rounded-xl
//                focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
//                outline-none transition shadow-sm hover:shadow-md"
//   />
//   <p className="text-sm text-gray-400 mt-1">
//     {message.length}/500 characters
//   </p>
// </div>

//               </form>
//            <CommonButton
//   label="Submit"
//   width="200px"
//   height="55px"
//   fontSize='text-xl'
//   letterSpacing="0.08em"
// />
//             </div>

//           </div>
//         </div>
//       </div>

//     </section>
//   );
// };

// export default ContactUs;
import React, { useState } from "react";
import heroImage from "../assets/images/arin.jpeg";
import CommonButton from "../assets/Common/CommonBtn";
import Portrait from "../assets/Common/Potrait";

const inputClass = `
  w-full px-6 py-2
  text-gray-900 placeholder-gray-400
  border border-gray-300 rounded-full 
  focus:border-[#5E67E6] focus:ring-2 focus:ring-indigo-200
  outline-none transition 
`;

const ContactUs = () => {
  const [message, setMessage] = useState("");

  return (
    <section className="relative bg-white py-20 lg:py-32" id="contact">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* CENTER THE WHOLE BLOCK */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-5 items-center">
            {/* LEFT: Image Card */}
           <Portrait imageSrc={heroImage} imageAlt="Arin Bhalodiya" sizeClass="w-80 h-[420px] rounded-2xl" showLeftIcon={true} />

            {/* RIGHT: Content & Form */}
            <div className="space-y-6 lg:space-y-7">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-antonio font-bold tracking-tight leading-none text-[#303030]">
                LET&apos;S WORK TOGETHER
              </h2>

              <p className="text-md md:text-lg text-[#303030] leading-relaxed opacity-90  font-inter max-w-2xl">
                Let&apos;s build something impactful together—whether it&apos;s
                your brand, your website, or your next big idea.
              </p>

              <form className="space-y-4 font-inter">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#5E67E6] mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium  mb-2 text-[#5E67E6]">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="your@gmail.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium  mb-2 text-[#5E67E6]">
                    Service Needed?
                  </label>
                  <select className={inputClass}>
                    <option>Select...</option>
                    <option>Branding</option>
                    <option>Web Design</option>
                    <option>Development</option>
                    <option>Marketing</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium  mb-2 text-[#5E67E6]">
                    What Can I Help You With?
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Hello, I'd like to enquire about..."
                    maxLength={500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-6 py-2
  text-gray-900 placeholder-gray-400
  border border-gray-300 rounded-3xl 
  focus:border-[#5E67E6] focus:ring-2 focus:ring-indigo-200
  outline-none transition" // use same inputClass for consistent style
                  />
                  <p className="text-sm text-gray-400 mt-1">
                    {message.length}/500 characters
                  </p>
                </div>
              </form>

              <CommonButton
                label="Submit"
                width="200px"
                height="55px"
                fontSize="text-xl"
                letterSpacing="0.08em"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
