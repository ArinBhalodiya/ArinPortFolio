// src/components/SingleProjectPage.tsx
import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { featuredProjects, moreProjects } from "../assets/data/projectdata";
import { ArrowLeft } from "lucide-react";
import theme from "../assets/colors/theme";

const allProjects = [...featuredProjects, ...moreProjects];

const SingleProjectPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-red-600 mb-4">Project Not Found</h1>
          <p className="text-xl text-gray-600">Slug: "{slug}"</p>
          <p className="mt-4">
            <Link to="/projects" className="text-[#5E67E6] underline">
              ← Back to Projects
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const relatedProjects = moreProjects.filter((p) => p.id !== project.id);

  return (
    // Add `scroll-smooth` here so the entire page uses smooth scrolling for anchor/programmatic scrolls
    <div className="min-h-screen w-full bg-white scroll-smooth">
      {/* Container: unified max-width + equal horizontal padding both sides */}
      <div className="pt-24 max-w-7xl mx-auto px-5 sm:px-7 lg:px-8">
        {/* Hero */}
        <header className="mb-20">
          <div className="pt-12 text-left">
            <div
              className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-inter border mb-6"
              style={{ color: theme.PRIMARY_COLOR, borderColor: theme.PRIMARY_COLOR }}
            >
              {project.tag}
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-antonio font-bold text-[#303030] tracking-tight leading-tight">
              {project.title}
            </h1>
            <p className="mt-8 text-lg sm:text-xl lg:text-2xl text-[#303030]/70 max-w-4xl leading-relaxed font-inter">
              {project.description}
            </p>
          </div>
        </header>

        {/* Hero Image */}
        <section className="mb-32">
          <motion.div
            className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[16/8]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {project.gradient && (
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-70`} />
            )}
            {project.image ? (
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gray-200" />
            )}
          </motion.div>
        </section>

        {/* More Projects */}
        <section className="pb-32">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-antonio font-bold text-[#303030] mb-12">
            MORE PROJECTS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {relatedProjects.map((p) => (
              <Link
                key={p.id}
                to={`/projects/${p.slug}`}
                className="group cursor-pointer space-y-6 project-card block no-underline"
              >
                <div className="aspect-[2/1] rounded-3xl overflow-hidden shadow-lg">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="space-y-4">
                  <div className="inline-flex items-center px-4 py-1.5 text-[#5E67E6] rounded-full text-sm font-medium border border-[#5E67E6]">
                    {p.tag}
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-extrabold text-[#303030] tracking-tight leading-tight">
                    {p.title}
                  </h3>
                  <p className="text-base lg:text-lg text-[#303030]/60 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default SingleProjectPage;
