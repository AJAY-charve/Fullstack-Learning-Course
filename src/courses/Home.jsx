// import React from "react";
// import { Link } from "react-router-dom";

// const Home = () => {
//   const courses = [
//     { id: 1, name: "HTML", path: "/html", icon: "🌐", color: "bg-orange-500" },
//     { id: 2, name: "CSS", path: "/css", icon: "🎨", color: "bg-blue-500" },
//     {
//       id: 3,
//       name: "JavaScript - Part 1",
//       path: "/javascript-part-1",
//       icon: "📜",
//       color: "bg-yellow-500",
//     },
//     {
//       id: 4,
//       name: "JavaScript - Part 2",
//       path: "/javascript-part-2",
//       icon: "📜",
//       color: "bg-yellow-600",
//     },
//     {
//       id: 5,
//       name: "React & Redux",
//       path: "/react-redux",
//       icon: "⚛️",
//       color: "bg-cyan-500",
//     },
//     {
//       id: 6,
//       name: "Node.js, Express.js & MongoDB",
//       path: "/nodejs-expressjs-mongodb",
//       icon: "🚀",
//       color: "bg-green-500",
//     },
//     {
//       id: 7,
//       name: "DevOps & AWS",
//       path: "/devops-aws",
//       icon: "☁️",
//       color: "bg-purple-500",
//     },
//     {
//       id: 8,
//       name: "IT Guide",
//       path: "/it-guide",
//       icon: "💡",
//       color: "bg-indigo-500",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <div className="bg-white shadow-sm border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
//           <h1 className="text-3xl font-bold text-gray-900">📚 All Courses</h1>
//           <p className="text-gray-600 mt-2">
//             Choose your path and start learning today!
//           </p>
//         </div>
//       </div>

//       {/* Courses Grid */}
//       <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {courses.map((course) => (
//             <Link
//               key={course.id}
//               to={course.path}
//               className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-100"
//             >
//               <div className={`${course.color} p-4`}>
//                 <div className="text-4xl mb-2">{course.icon}</div>
//                 <h3 className="text-white font-semibold text-lg">
//                   {course.name}
//                 </h3>
//               </div>
//               <div className="p-4">
//                 <p className="text-gray-600 text-sm mb-3">
//                   Start learning {course.name} from basics to advanced
//                 </p>
//                 <div className="flex items-center text-blue-600 group-hover:text-blue-700 font-medium text-sm">
//                   <span>Start Course</span>
//                   <svg
//                     className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M9 5l7 7-7 7"
//                     />
//                   </svg>
//                 </div>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="bg-white border-t border-gray-200 mt-12">
//         <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
//           <p className="text-center text-gray-500 text-sm">
//             🚀 Master full-stack development with our comprehensive courses
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;

import React from "react";
import { Link } from "react-router-dom";

const courses = [
  {
    id: 1,
    name: "HTML",
    path: "/html",
    icon: "🌐",
    color: "from-orange-500 to-red-500",
    bg: "bg-orange-50",
    border: "border-orange-200",
    badge: "Beginner",
    badgeColor: "bg-orange-100 text-orange-700",
    desc: "Learn the building blocks of every website — structure, elements, forms, and semantic markup.",
    topics: ["Elements & Tags", "Forms", "Semantic HTML", "Accessibility"],
  },
  {
    id: 2,
    name: "CSS",
    path: "/css",
    icon: "🎨",
    color: "from-blue-500 to-indigo-500",
    bg: "bg-blue-50",
    border: "border-blue-200",
    badge: "Beginner",
    badgeColor: "bg-blue-100 text-blue-700",
    desc: "Style beautiful interfaces with layouts, animations, Flexbox, Grid, and responsive design.",
    topics: ["Flexbox", "CSS Grid", "Animations", "Responsive Design"],
  },
  {
    id: 3,
    name: "JavaScript — Part 1",
    path: "/javascript-part-1",
    icon: "📜",
    color: "from-yellow-400 to-orange-400",
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    badge: "Beginner",
    badgeColor: "bg-yellow-100 text-yellow-700",
    desc: "Core JS fundamentals — variables, functions, loops, DOM manipulation, and ES6+ features.",
    topics: ["Variables & Types", "Functions", "DOM", "ES6+"],
  },
  {
    id: 4,
    name: "JavaScript — Part 2",
    path: "/javascript-part-2",
    icon: "⚙️",
    color: "from-yellow-500 to-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    badge: "Intermediate",
    badgeColor: "bg-amber-100 text-amber-700",
    desc: "Advanced JS — async/await, Promises, closures, prototypes, and event-driven patterns.",
    topics: ["Async/Await", "Promises", "Closures", "Prototypes"],
  },
  {
    id: 5,
    name: "React & Redux",
    path: "/react-redux",
    icon: "⚛️",
    color: "from-cyan-500 to-blue-500",
    bg: "bg-cyan-50",
    border: "border-cyan-200",
    badge: "Intermediate",
    badgeColor: "bg-cyan-100 text-cyan-700",
    desc: "Build powerful SPAs with React hooks, component patterns, and Redux state management.",
    topics: ["Hooks", "Components", "Redux", "React Router"],
  },
  {
    id: 6,
    name: "Node.js, Express & MongoDB",
    path: "/nodejs-expressjs-mongodb",
    icon: "🚀",
    color: "from-green-500 to-emerald-600",
    bg: "bg-green-50",
    border: "border-green-200",
    badge: "Intermediate",
    badgeColor: "bg-green-100 text-green-700",
    desc: "Build scalable backend APIs with Node.js, RESTful routes in Express, and MongoDB databases.",
    topics: ["REST APIs", "Express", "MongoDB", "Authentication"],
  },
  {
    id: 7,
    name: "DevOps & AWS",
    path: "/devops-aws",
    icon: "☁️",
    color: "from-purple-500 to-violet-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    badge: "Advanced",
    badgeColor: "bg-purple-100 text-purple-700",
    desc: "Master CI/CD pipelines, Docker, Kubernetes, Terraform, and deploy to AWS like a pro.",
    topics: ["Docker", "Kubernetes", "CI/CD", "Terraform"],
  },
  {
    id: 8,
    name: "IT Guide",
    path: "/it-guide",
    icon: "💡",
    color: "from-indigo-500 to-purple-500",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    badge: "All Levels",
    badgeColor: "bg-indigo-100 text-indigo-700",
    desc: "Essential IT concepts — networking, operating systems, security, and industry best practices.",
    topics: ["Networking", "Linux", "Security", "Best Practices"],
  },
];

const stats = [
  { label: "Courses", value: "8" },
  { label: "Topics Covered", value: "100+" },
  { label: "From Zero to", value: "Pro" },
];

const Home = () => {
  return (
    <div
      className="min-h-screen bg-gray-950 text-white"
      style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}
    >
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-gray-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Full-Stack Development Roadmap
          </div>

          <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-4 leading-tight">
            Learn to Code
            <span className="block bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Zero to Full-Stack Pro
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            A complete structured learning path — from your first HTML tag to
            deploying production apps on AWS. Everything in one place, no fluff.
          </p>

          <div className="flex justify-center gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold text-white">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl font-bold text-white">All Courses</h2>
            <p className="text-gray-500 mt-1 text-sm">
              Follow the order for the best learning experience
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
            <span className="w-2 h-2 rounded-full bg-green-400" /> Beginner
            <span className="w-2 h-2 rounded-full bg-yellow-400 ml-2" />{" "}
            Intermediate
            <span className="w-2 h-2 rounded-full bg-purple-400 ml-2" />{" "}
            Advanced
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {courses.map((course, index) => (
            <Link
              key={course.id}
              to={course.path}
              className="group relative bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40 flex flex-col"
            >
              {/* Top gradient bar */}
              <div
                className={`h-1.5 w-full bg-gradient-to-r ${course.color}`}
              />

              {/* Card content */}
              <div className="p-5 flex flex-col flex-1">
                {/* Number + Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-gray-600">
                    #{String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${course.badgeColor}`}
                  >
                    {course.badge}
                  </span>
                </div>

                {/* Icon + Title */}
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-xl flex-shrink-0`}
                  >
                    {course.icon}
                  </div>
                  <h3 className="text-white font-bold text-sm leading-tight">
                    {course.name}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-500 text-xs leading-relaxed mb-4 flex-1">
                  {course.desc}
                </p>

                {/* Topics */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {course.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-xs bg-gray-800 text-gray-400 border border-gray-700 px-2 py-0.5 rounded-md"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div
                  className={`flex items-center gap-1.5 text-xs font-semibold bg-gradient-to-r ${course.color} bg-clip-text text-transparent group-hover:gap-2.5 transition-all`}
                >
                  <span>Start Learning</span>
                  <svg
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                    style={{ color: "currentColor" }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Path Banner */}
      <div className="max-w-6xl mx-auto px-6 pb-16">
        <div className="relative rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/60 to-cyan-900/60" />
          <div className="absolute inset-0 border border-white/10 rounded-2xl" />
          <div className="relative px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Follow the Roadmap
              </h3>
              <p className="text-gray-400 text-sm max-w-md">
                Start from HTML and work your way up. Each course builds on the
                last — skip ahead only if you already know the material.
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {["🌐", "🎨", "📜", "⚛️", "🚀", "☁️"].map((icon, i) => (
                <React.Fragment key={i}>
                  <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-lg">
                    {icon}
                  </div>
                  {i < 5 && <span className="text-gray-600 text-xs">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-6 text-center">
          <p className="text-gray-600 text-sm">
            🚀 Master full-stack development — one course at a time
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
