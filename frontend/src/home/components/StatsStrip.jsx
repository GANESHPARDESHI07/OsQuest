
function StatsStrip() {

  const stats = [

    {
      number: "6+",
      label: "Core Modules",
    },

    {
      number: "15+",
      label: "Interactive Simulations",
    },

    {
      number: "Real-time",
      label: "Visual Learning",
    },

    {
      number: "Gamified",
      label: "Experience",
    },

  ];

  return (

    <section className="
    w-full
    px-20
    py-10
    ">

      <div className="
      w-full
      grid
     grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
      gap-6
      ">

        {stats.map((item, index) => (

          <div
            key={index}
            className="
            w-full
            rounded-3xl
            border
            border-cyan-500/10
            bg-white/5
            backdrop-blur-xl
            p-8
            hover:border-cyan-400/30
            hover:-translate-y-2
            transition-all
            "
          >

            <h2 className="
            text-4xl
            font-black
            text-cyan-400
            ">

              {item.number}

            </h2>

            <p className="
            mt-3
            text-zinc-400
            text-lg
            ">

              {item.label}

            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default StatsStrip;

