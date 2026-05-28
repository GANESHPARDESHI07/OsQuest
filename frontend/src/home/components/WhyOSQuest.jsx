import Reveal from "./Reveal";
function WhyOSQuest() {

  const points = [

    "Learn by Doing",
    "Real-time Visualizations",
    "Interactive Simulations",
    "Gamified Progression",
    "Track Your Growth",

  ];

  return (

    <section className="
    px-20
    py-28
    ">

      <div className="
      grid
      grid-cols-2
      gap-16
      items-center
      ">

        {/* LEFT */}
<Reveal>
        <div>

          <p className="
          text-cyan-400
          text-lg
          mb-4
          ">

            Why OSQuest?

          </p>

          <h1 className="
          text-6xl
          font-black
          leading-tight
          ">

            Learn Operating Systems
            Through Interaction

          </h1>

          <p className="
          mt-8
          text-zinc-400
          text-xl
          leading-relaxed
          ">

            Traditional OS learning relies heavily on
            theory and memorization.

            OSQuest transforms complex concepts into
            interactive experiences that help students
            visualize scheduling, memory management
            and system behavior in real-time.

          </p>

          {/* FEATURES */}

          <div className="
          mt-12
          flex
          flex-col
          gap-5
          ">

            {points.map((point, index) => (

              <div
                key={index}
                className="
                flex
                items-center
                gap-4
                "
              >

                <div className="
                w-4
                h-4
                rounded-full
                bg-cyan-400
                shadow-lg
                shadow-cyan-500/50
                "></div>

                <p className="
                text-lg
                text-zinc-300
                ">

                  {point}

                </p>

              </div>

            ))}

          </div>

        </div>

        </Reveal>

        {/* RIGHT */}

        <Reveal delay={0.2}>

        <div className="
        relative
        flex
        items-center
        justify-center
        ">

          {/* GLOW */}

          <div className="
          absolute
          w-[350px]
          h-[350px]
          rounded-full
          bg-cyan-500/20
          blur-3xl
          "></div>

          {/* MAIN CARD */}

          <div className="
          relative
          w-[420px]
          h-[420px]
          rounded-[40px]
          border
          border-cyan-500/20
          bg-white/5
          backdrop-blur-xl
          flex
          items-center
          justify-center
          shadow-2xl
          ">

            <div className="
            text-[180px]
            select-none
            animate-pulse
            ">

              🎮

            </div>

          </div>

        </div>
</Reveal>
      </div>

    </section>
  );
}

export default WhyOSQuest;

