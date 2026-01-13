// import React from "react";
// import { featuredProjects, moreProjects } from "../assets/data/projectdata";
// import ScrollStack, { ScrollStackItem } from "../components/ScrollStack";

// const FeaturedProjects: React.FC = () => {
//   return (
//     <div className="min-h-screen w-full bg-white  py-16 space-y-20">
//       {/* Hero Section */}
//       <div className="max-w-6xl mx-auto pt-32">
//         <div className="space-y-4 sm:space-y-6">
//           <h1
//             className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl font-antonio font-bold text-[#303030] tracking-tight leading-tight"
//             style={{ opacity: 1 }}
//           >
//             FEATURED PROJECTS
//           </h1>

//           <p className="text-base sm:text-lg lg:text-xl text-[#303030] max-w-2xl leading-relaxed font-inter">
//             These selected projects reflect my passion for blending <br />{" "}
//             strategy with creativity — solving real problems through <br />{" "}
//             thoughtful design and impactful storytelling.
//           </p>
//         </div>
//       </div>

//       {/* Scroll Stack Section */}
//       <ScrollStack
//         itemDistance={10}
//         itemScale={0.03}
//         itemStackDistance={14}
//         stackPosition="28%"
//         scaleEndPosition="12%"
//         baseScale={0.9}
//         rotationAmount={0}
//         blurAmount={1.2}
//         onStackComplete={() => console.log("Stack completed!")}
//       >
//         {featuredProjects.map((project, index) => (
//           <ScrollStackItem
//             key={index}
//             itemClassName="max-w-6xl mx-auto min-h-[600px] sm:min-h-[700px] lg:min-h-[800px] project-card"
//           >
//             {/* Gradient Background */}
//             <div
//               className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
//             />

//             {/* Decorative Spiral Effect */}
//             <div className="absolute inset-0 opacity-20 sm:opacity-25">
//               <svg
//                 viewBox="0 0 1200 800"
//                 className="w-full h-full"
//                 preserveAspectRatio="xMidYMid slice"
//               >
//                 <defs>
//                   <radialGradient id={`grad${index}`}>
//                     <stop offset="0%" stopColor="white" stopOpacity="0.5" />
//                     <stop offset="100%" stopColor="white" stopOpacity="0" />
//                   </radialGradient>
//                 </defs>

//                 {[...Array(15)].map((_, i) => (
//                   <ellipse
//                     key={i}
//                     cx="600"
//                     cy="400"
//                     rx={80 + i * 55}
//                     ry={65 + i * 44}
//                     fill="none"
//                     stroke={`url(#grad${index})`}
//                     strokeWidth="2.5"
//                     transform={`rotate(${i * 12} 600 400)`}
//                     opacity={0.7 - i * 0.045}
//                   />
//                 ))}
//               </svg>
//             </div>

//             {/* Content */}
//             <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center z-10 py-12 sm:py-16">
//               <div className="inline-flex items-center px-4 sm:px-5 py-1.5 sm:py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-xs sm:text-sm font-semibold mb-6 sm:mb-8 shadow-lg">
//                 {project.tag}
//               </div>

//               <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 lg:mb-8 tracking-tight leading-tight drop-shadow-2xl px-2">
//                 {project.title}
//               </h2>

//               <p className="text-sm sm:text-base lg:text-lg text-white/95 max-w-xs sm:max-w-md lg:max-w-3xl leading-relaxed drop-shadow-lg px-2">
//                 {project.description}
//               </p>
//             </div>
//           </ScrollStackItem>
//         ))}
//       </ScrollStack>

//       <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 ">
//         <div className="flex items-center gap-8 mb-12">
//           <h2 className="text-5xl sm:text-6xl lg:text-7xl font-antonio font-bold text-[#303030]">
//             MORE PROJECTS
//           </h2>
//           <div className="flex-1 h-px bg-gray-300"></div>
//         </div>

//         {/* 2x2 Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
//           {moreProjects.map((project, index) => (
//             <div
//               key={index}
//               className="group cursor-pointer space-y-6 project-card"
//             >
//               {/* Image */}
//               <div className="aspect-[2/1] rounded-3xl overflow-hidden">
//                 <img
//                   src={project.image}
//                   alt={project.title}
//                   className="w-full h-full object-cover transition-transform "
//                 />
//               </div>

//               {/* Content */}
//               <div className="space-y-4 ">
//                 <div
//                   className="inline-flex items-center px-4 py-1.5   text-[#5E67E6] rounded-full text-sm font-medium"
//                   style={{ borderColor: "#5E67E6", borderWidth: 1 }}
//                 >
//                   {project.tag}
//                 </div>

//                 <h3 className="text-2xl lg:text-3xl font-extrabold text-[#303030] tracking-tight leading-tight">
//                   {project.title}
//                 </h3>

//                 <p className="text-base lg:text-lg text-[#303030]/60 leading-relaxed">
//                   {project.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// };

// export default FeaturedProjects;
import React from "react";
import { Link } from "react-router-dom";
import { featuredProjects, moreProjects } from "../assets/data/projectdata";
import ScrollStack, { ScrollStackItem } from "../components/ScrollStack";

const FeaturedProjects: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-white py-16 space-y-20">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto pt-32 px-4 sm:px-6 lg:px-0">
        <div className="space-y-4 sm:space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl font-antonio font-bold text-[#303030] tracking-tight leading-tight">
            FEATURED PROJECTS
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-[#303030] max-w-2xl leading-relaxed font-inter">
            These selected projects reflect my passion for blending strategy
            with creativity — solving real problems through thoughtful design
            and impactful storytelling.
          </p>
        </div>
      </div>

      {/* Scroll Stack Section */}
      <ScrollStack
        itemDistance={10}
        itemScale={0.03}
        itemStackDistance={14}
        stackPosition="28%"
        scaleEndPosition="12%"
        baseScale={0.9}
        rotationAmount={0}
        blurAmount={1.2}
      >
        {featuredProjects.map((project) => (
          <ScrollStackItem
            key={project.id}
            itemClassName="max-w-6xl mx-auto min-h-[600px] sm:min-h-[700px] lg:min-h-[800px] project-card relative"
          >
            {/* Clickable overlay */}
            <Link
              to={`/projects/${project.slug}`}
              className="absolute inset-0 z-30"
              aria-label={`View ${project.title}`}
            />

            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
            />

            <div className="absolute inset-0 opacity-20 sm:opacity-25">
              <svg
                viewBox="0 0 1200 800"
                className="w-full h-full"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <radialGradient id={`grad-${project.id}`}>
                    <stop offset="0%" stopColor="white" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {[...Array(15)].map((_, i) => (
                  <ellipse
                    key={i}
                    cx="600"
                    cy="400"
                    rx={80 + i * 55}
                    ry={65 + i * 44}
                    fill="none"
                    stroke={`url(#grad-${project.id})`}
                    strokeWidth="2.5"
                    transform={`rotate(${i * 12} 600 400)`}
                    opacity={0.7 - i * 0.045}
                  />
                ))}
              </svg>
            </div>

            <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center z-10 py-12 sm:py-16">
              <div className="inline-flex items-center px-4 sm:px-5 py-1.5 sm:py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-xs sm:text-sm font-semibold mb-6 sm:mb-8 shadow-lg">
                {project.tag}
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 lg:mb-8 tracking-tight leading-tight drop-shadow-2xl px-2">
                {project.title}
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-white/95 max-w-xs sm:max-w-md lg:max-w-3xl leading-relaxed drop-shadow-lg px-2">
                {project.description}
              </p>
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>

      {/* MORE PROJECTS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="flex items-center gap-8 mb-12">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-antonio font-bold text-[#303030]">
            MORE PROJECTS
          </h2>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {moreProjects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.slug}`}
              className="group cursor-pointer space-y-6 project-card block no-underline hover:no-underline"
            >
              <div className="aspect-[2/1] rounded-3xl overflow-hidden shadow-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="space-y-4">
                <div className="inline-flex items-center px-4 py-1.5 text-[#5E67E6] rounded-full text-sm font-medium border border-[#5E67E6]">
                  {project.tag}
                </div>
                <h3 className="text-2xl lg:text-3xl font-anotnio  text-[#303030] tracking-tight leading-tight">
                  {project.title}
                </h3>
                <p className="text-base lg:text-lg text-[#303030]/60 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FeaturedProjects;
