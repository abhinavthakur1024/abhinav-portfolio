import React from "react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-fit bg-[#0f172a] flex flex-col items-center justify-start px-4 py-12 text-white">

      {/* Profile Image */}
      <img
        src="/me.png"
        alt="Abhinav Thakur"
        className="w-70 h-70 rounded-xl object-cover shadow-lg border-2 border-white"
      />

      {/* Name & Title */}
     
<h1 className="text-6xl font-extrabold mt-10 text-center text-white-400 drop-shadow-lg">
  ╰‿╯ 𝒜𝒷𝒽𝒾𝓃𝒶𝓋 𝒯𝒽𝒶𝓀𝓊𝓇 ╰‿╯
</h1>

   <div className="w-full max-w-screen-xl mt-10 mx-auto px-4">
  <p className="text-5xl text-white-300 mt-2 font-extrabold text-center tracking-wider">
    Full Stack Developer with Analytical Edge
  </p>
</div>



      {/* Description */}
      <p  className="text-4xl font-semibold  leading-relaxed text-center mt-10">
       Skilled in building responsive web apps, scalable backend systems, 
       and turning data into actionable insights. I blend frontend skills, backend logic, and analytics to craft impactful tech solutions
      </p>


<h2 className="text-6xl font-bold text-center mt-10 mb-13 text-white-300">
        🌐 𝓦𝓔𝓑 𝓟𝓡𝓞𝓙𝓔𝓒𝓣𝓢
      </h2>
      {/* Top Gradient Divider */}
      <div className="w-full h-1 bg-gradient-to-r from-white-500 to-purple-600 opacity-60 mt-10 mb-6 rounded-full" />

      {/* Projects Section (inside same section) */}
      <div className="space-y-6  w-full w-full">
        {/* Project 1 */}
        <div className="bg-[#1e293b] rounded-xl shadow-xl p-6">
          <h2 className="text-4xl font-bold text-white-300 mb-2">💡 SaaS Landing Page Project</h2>
          <p className="text-gray-300 text-3xl leading-relaxed">
            A modern, responsive SaaS-based landing page deployed on Vercel using React and Vite.
          </p>
          
          <ul className="list-disc list-inside text-2xl text-white-400 mt-2">
            <li>Clean UI/UX design with smooth navigation</li>
            <li>Built with React, Vite, Tailwind CSS</li>
            <li>Fully responsive across all devices</li>
          </ul>
        </div>

        {/* Project 2 */}
        <div className="bg-[#1e293b] rounded-xl shadow-xl p-6">
          <h2 className="text-4xl font-bold text-white-300 mb-2">🤖 𝓐𝓘-𝓢𝓞𝓒: 𝓘𝓷𝓽𝓮𝓵𝓵𝓲𝓰𝓮𝓷𝓽 𝓣𝓱𝓻𝓮𝓪𝓽 𝓗𝓾𝓷𝓽𝓲𝓷𝓰 𝓐𝓰𝓮𝓷𝓽</h2>
          <p className="text-white-300 text-3xl leading-relaxed">
          Research project for anomaly detection in logs (lateral movement, privilege escalation)
          </p>
          <ul className="list-disc list-inside text-2xl text-white-400 mt-2">
            <li>Pipeline: log generator → preprocessing → anomaly detection → ELK</li>
            <li>ML: K-Means & Isolation Forest (scikit-learn), tunable thresholds</li>
            <li>Stack: Python, Pandas, scikit-learn, ELK (Elasticsearch + Kibana), Docker</li>
          </ul>
        </div>

        {/* Project 3 */}
        <div className="bg-[#1e293b] rounded-xl shadow-xl p-6">
          <h2 className="text-4xl font-bold text-white-300 mb-2">🎬 Movie Streaming Platform</h2>
          <p className="text-white-300 text-3xl leading-relaxed">
            A Netflix-style streaming site with React frontend and Node/MongoDB backend, supporting HD/4K video and user login.
          </p>
          <ul className="list-disc list-inside text-2xl text-white-400 mt-2">
            <li>Video player with resume/playback feature</li>
            <li>Authentication and subscription plans</li>
            <li>Cloud-based media handling</li>
          </ul>
        </div>

        {/* Project 4 */}
        <div className="bg-[#1e293b] rounded-xl shadow-xl p-6">
          <h2 className="text-4xl font-bold text-white-300 mb-2">🚌 Bus Reservation System</h2>
          <p className="text-gray-300 text-3xl leading-relaxed">
            A command-line booking app in C with HTML frontend for UI. Handles seat reservations, cancellations, and logs.
          </p>
          <ul className="list-disc list-inside text-2xl text-white-400 mt-2">
            <li>Robust logic in pure C</li>
            <li>Frontend created with HTML/CSS/JS</li>
            <li>Used in academic course project</li>
 </ul>
        </div>
            
        {/* Project 4 */}
        <div className="bg-[#1e293b] rounded-xl shadow-xl p-6">
          <h2 className="text-4xl font-bold text-white-300 mb-2">
            ♟️ Checkmate Challenge</h2>
          <p className="text-white-300 text-3xl leading-relaxed">
            A browser-based chess puzzle game focused on strategy and precision, built using HTML, CSS, and JavaScript.
          </p>
          <ul className="list-disc list-inside text-2xl text-white-400 mt-2">
            <li>Designed an interactive chessboard with drag-and-drop functionality</li>
            <li>Introduced a move-limit challenge mode to enhance gameplay</li>
            <li>Fully responsive interface, playable across all devices</li>

          </ul>
        </div>
      </div>

      
    </section>
  );
}
