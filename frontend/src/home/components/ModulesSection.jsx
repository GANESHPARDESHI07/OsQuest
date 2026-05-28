
import ModuleCard from "./ModuleCard";
import Reveal from "./Reveal";

function ModulesSection() {

  const modules = [

    {
      title: "CPU Scheduling",
      description:
        "Visualize FCFS, SJF, Round Robin and Priority scheduling algorithms in real-time.",

      color: "cyan",

      icon: "⚡",
    },

    {
      title: "Memory Management",
      description:
        "Understand paging, segmentation and memory allocation through interactive gameplay.",

      color: "purple",

      icon: "🧠",
    },

    {
      title: "Disk Scheduling",
      description:
        "Compare SSTF, SCAN, LOOK and disk optimization techniques visually.",

      color: "pink",

      icon: "💿",
    },

    {
      title: "Page Replacement",
      description:
        "Learn FIFO, LRU and Optimal page replacement with animated simulations.",

      color: "yellow",

      icon: "📄",
    },

  ];

  return (

    <section  id="modules" className="
    px-20
    py-24
    ">
        <Reveal>

      {/* HEADING */}

      <div className="mb-16">

        <p className="
        text-cyan-400
        text-lg
        mb-4
        ">

          Explore Modules

        </p>

        <h1 className="
        text-6xl
        font-black
        leading-tight
        ">

          Interactive OS Labs

        </h1>

      </div>
      </Reveal>


      {/* GRID */}
<Reveal delay={0.2}>
      <div className="
      grid
      grid-cols-1
      lg:grid-cols-2
      ">

        {modules.map((module, index) => (

          <ModuleCard
            key={index}
            title={module.title}
            description={module.description}
            color={module.color}
            icon={module.icon}
          />

        ))}

      </div>
    </Reveal>

    </section>
  );
}

export default ModulesSection;

