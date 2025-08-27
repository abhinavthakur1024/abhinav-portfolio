import React from "react";

const projects = [
  {
    title: "Power BI: IPL Performance Dashboard",
    description:
      "Built an interactive IPL player analytics dashboard in Power BI to visualize season-wise and match-wise performance metrics. Includes filters for team, pitch type, and player roles.",
    tools: ["Power BI", "Excel", "DAX", "Cricket Dataset"],
  },
  {
    title: "Customer Segmentation Analysis",
    description:
      "Performed K-means clustering on customer data to identify high-value segments. Helped marketing team target specific user groups.",
    tools: ["Python", "Pandas", "Sklearn", "Seaborn"],
  },
  {
    title: "Sales Trend Forecasting",
    description:
      "Created a forecasting model to predict future sales using time-series data from retail chain. Used Prophet and seasonal decomposition.",
    tools: ["Python", "Facebook Prophet", "Matplotlib"],
  },
  {
    title: "Ecommerse sales dashboard",
    description:
      "Built an interactive dashboard to analyze regional sales, profit trends, and customer purchasing behavior. Enabled drill-downs by product category, sub-category, and time period for actionable business insights.",
    tools: ["PowerBI", "Excel", "DAX", "Salesdataset"],
  },
];

export default function Projects() {
  return (
    <section className="bg-[#0f172a] pt-8 pb-16 px-6 text-white">
      <h2 className="text-6xl font-bold text-center mb-16 text-white-300">
        📊 𝔸ℕ𝔸𝕃𝕐𝕋𝕀ℂ𝕊 ℙℝ𝕆𝕁𝔼ℂ𝕋𝕊
      </h2>

      <div className="flex flex-wrap justify-center gap-10 max-w-screen-2xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-[#1e293b] hover:bg-[#1f2937] border border-gray-700 p-12 rounded-3xl transition duration-300 shadow-xl"
            style={{
              
              width: "1500px", // Wider project card
              
            }}
          >
            <h3 className="text-4xl font-semibold mb-6 text-cyan-300">
              {project.title}
            </h3>
            <p className="text-gray-200 mb-6 text-2xl leading-relaxed">
              {project.description}
            </p>
            <p className="text-xl text-white-400">
              🛠 <strong>Tools:</strong> {project.tools.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
