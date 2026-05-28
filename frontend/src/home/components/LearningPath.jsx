import { motion } from "framer-motion";

function LearningPath() {

  const steps = [

    {
      number: "1",
      title: "Start",
      color: "cyan",
      icon: "🚀",
    },

    {
      number: "2",
      title: "CPU",
      color: "purple",
      icon: "⚡",
    },

    {
      number: "3",
      title: "Memory",
      color: "pink",
      icon: "🧠",
    },

    {
      number: "4",
      title: "Paging",
      color: "yellow",
      icon: "📄",
    },

    {
      number: "5",
      title: "Disk",
      color: "cyan",
      icon: "💿",
    },

    {
      number: "6",
      title: "Advanced",
      color: "purple",
      icon: "🧩",
    },

  ];

  const colors = {

    cyan: {
      border: "border-cyan-400/30",
      bg: "bg-cyan-400/10",
      text: "text-cyan-300",
      glow: "shadow-cyan-500/20",
    },

    purple: {
      border: "border-purple-400/30",
      bg: "bg-purple-400/10",
      text: "text-purple-300",
      glow: "shadow-purple-500/20",
    },

    pink: {
      border: "border-pink-400/30",
      bg: "bg-pink-400/10",
      text: "text-pink-300",
      glow: "shadow-pink-500/20",
    },

    yellow: {
      border: "border-yellow-400/30",
      bg: "bg-yellow-400/10",
      text: "text-yellow-300",
      glow: "shadow-yellow-500/20",
    },

  };

  return (

    <section className="
    px-20
    py-28
    relative
    ">

      {/* HEADING */}

      <div className="mb-20 text-center">

        <p className="
        text-cyan-400
        text-lg
        mb-4
        ">

          Your Journey

        </p>

        <h1 className="
        text-6xl
        font-black
        ">

          OS Learning Path

        </h1>

      </div>

      {/* PATH */}

      <div className="
      relative
      grid
grid-cols-2
lg:grid-cols-6
gap-10
      ">

        {/* CONNECTING LINE */}

        <div className="
        absolute
        top-1/2
        hidden
lg:block
        left-0
        w-full
        h-[2px]
        bg-gradient-to-r
        from-cyan-500
        via-pink-500
        to-yellow-500
        opacity-30
        "></div>

        {steps.map((step, index) => {

          const style = colors[step.color];

          return (

            <motion.div

initial={{
  opacity: 0,
  y: 40,
}}

whileInView={{
  opacity: 1,
  y: 0,
}}

transition={{
  duration: 0.5,
  delay: index * 0.15,
}}

viewport={{
  once: true,
}}

              key={index}
              className="
              relative
              z-10
              flex
              flex-col
              items-center
              "
            >

              {/* CIRCLE */}

              <div className={`
              w-28
              h-28
              rounded-full
              border
              flex
              flex-col
              items-center
              justify-center
              backdrop-blur-xl
              transition-all
              hover:scale-110
              shadow-2xl
              ${style.border}
              ${style.bg}
              ${style.glow}
              `}>

                <div className="text-3xl mb-1">

                  {step.icon}

                </div>

                <p className={`
                text-sm
                font-bold
                ${style.text}
                `}>

                  {step.number}

                </p>

              </div>

              {/* TITLE */}

              <p className="
              mt-5
              text-lg
              font-semibold
              text-zinc-300
              ">

                {step.title}

              </p>

            </motion.div>
          );
        })}

      </div>

    </section>
  );
}

export default LearningPath;

