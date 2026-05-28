import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { useNavigate } from "react-router-dom";

function HeroSection() {

    const navigate = useNavigate();

  return (

    <motion.section 


    initial={{ opacity: 0, y: 60 }}

animate={{ opacity: 1, y: 0 }}

transition={{
  duration: 0.8,
}}
    
    
    
    
    
    className="
   min-h-screen
grid
grid-cols-1
lg:grid-cols-2
gap-20
items-center
px-6
sm:px-10
lg:px-20
relative
overflow-hidden
pt-32
    ">
        <Reveal>

      {/* LEFT SIDE */}

      <div className="max-w-2xl z-10">

        <div className="
        inline-block
        px-5
        py-2
        rounded-full
        border
        border-cyan-500/30
        bg-cyan-500/10
        text-cyan-300
        text-sm
        mb-8
        ">

          Gamified OS Learning Platform

        </div>

        <h1 className="
        text-5xl
        sm:text-6xl
        lg:text-7xl
        font-black
        leading-tight
        tracking-tight
        ">

          Learn Operating Systems

          <span className="
          block
          text-cyan-400
          ">

            By Playing

          </span>

        </h1>

        <p className="
        mt-8
        text-zinc-400
        text-2xl
        leading-relaxed
        max-w-xl
        ">

          Interactive simulations for CPU scheduling,
          memory management, paging and disk algorithms.

        </p>

        <div className="flex gap-6 mt-10">

          <button 
          onClick={() => navigate("/map")}

          className="
          px-8
          py-4
          rounded-2xl
          bg-cyan-400
          text-black
          font-bold
          text-lg
          hover:scale-105
          hover:shadow-xl
        hover:shadow-cyan-500/30
          hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]
          transition-all
          ">

            Start Learning

          </button>

          <button

onClick={() => {

  document
    .getElementById("modules")
    ?.scrollIntoView({

      behavior: "smooth",

    });
}} className="
          px-8
          py-4
          rounded-2xl
          border
          border-zinc-700
          bg-white/5
          text-white
          text-lg
          hover:border-cyan-400
          transition-all
          ">

            Explore Modules

          </button>

        </div>
        <div className="
absolute
top-0
left-[-100%]
w-full
h-full
bg-gradient-to-r
from-transparent
via-cyan-400/10
to-transparent
skew-x-12
animate-pulse
"></div>

      </div>
      </Reveal>

      {/* RIGHT SIDE */}

      <Reveal delay={0.2}>

      <motion.div

animate={{
  y: [0, -12, 0],
}}

transition={{
  duration: 4,
  repeat: Infinity,
  ease: "easeInOut",
}}

className="
relative
w-full
max-w-[650px]
h-auto
min-h-[500px]
rounded-[40px]
border
border-cyan-500/20
bg-white/5
backdrop-blur-xl
overflow-hidden
shadow-2xl
"
>

        <div className="p-8 h-full flex flex-col justify-between">

          {/* TOP */}

          <div>

            <div className="
            flex
            items-center
            justify-between
            mb-8
            ">

              <h2 className="
              text-3xl
              font-bold
              text-cyan-300
              ">

                CPU Scheduling

              </h2>

              <div className="
              px-4
              py-2
              rounded-full
              bg-cyan-500/10
              text-cyan-400
              border
              border-cyan-500/20
              text-sm
              ">

                Round Robin

              </div>

            </div>

            {/* PROCESS QUEUE */}

            <div className="
            flex
            gap-4
            mb-10
            ">

          <motion.div

animate={{
  y: [0, -10, 0],
}}

transition={{
  duration: 1.8,
  repeat: Infinity,
}}

className="
w-20
h-20
rounded-2xl
bg-cyan-400
shadow-lg
shadow-cyan-500/30
flex
items-center
justify-center
font-bold
text-black
"
>

  P1

</motion.div>

              <motion.div

animate={{
  y: [0, -10, 0],
}}

transition={{
  duration: 2.2,
  repeat: Infinity,
}}

className="
w-20
h-20
rounded-2xl
bg-cyan-400
shadow-lg
shadow-cyan-500/30
flex
items-center
justify-center
font-bold
text-black
"
>

  P2

</motion.div>

              <motion.div

animate={{
  y: [0, -10, 0],
}}

transition={{
  duration: 2.6,
  repeat: Infinity,
}}

className="
w-20
h-20
rounded-2xl
bg-cyan-400
shadow-lg
shadow-cyan-500/30
flex
items-center
justify-center
font-bold
text-black
"
>

  P3

</motion.div>
             <motion.div

animate={{
  y: [0, -10, 0],
}}

transition={{
  duration: 3,
  repeat: Infinity,
}}

className="
w-20
h-20
rounded-2xl
bg-cyan-400
shadow-lg
shadow-cyan-500/30
flex
items-center
justify-center
font-bold
text-black
"
>

  P4

</motion.div>

            </div>

            {/* GANTT CHART */}

            <div>

              <p className="
              text-zinc-400
              mb-4
              ">

                Execution Timeline

              </p>

              <div className="
              h-16
              rounded-2xl
              overflow-hidden
              flex
              bg-zinc-900
              border
              border-zinc-800
              ">

                <div className="
                flex-[2]
                bg-cyan-400
                flex
                items-center
                justify-center
                text-black
                font-bold
                ">

                  P1

                </div>

                <div className="
                flex-1
                bg-purple-500
                flex
                items-center
                justify-center
                font-bold
                ">

                  P2

                </div>

                <div className="
                flex-[3]
                bg-pink-500
                flex
                items-center
                justify-center
                font-bold
                ">

                  P3

                </div>

                <div className="
                flex-[2]
                bg-yellow-400
                text-black
                flex
                items-center
                justify-center
                font-bold
                ">

                  P4

                </div>

              </div>

            </div>

          </div>

          {/* STATS */}

          <div className="
          grid
          grid-cols-3
          gap-5
          mt-10
          ">

            <div className="
            p-5
            rounded-2xl
            bg-white/5
            border
            border-white/10
            ">

              <p className="text-zinc-400 text-sm">
                Avg Waiting Time
              </p>

              <h3 className="
              text-3xl
              text-cyan-400
              font-bold
              mt-2
              ">

                11.2

              </h3>

            </div>

            <div className="
            p-5
            rounded-2xl
            bg-white/5
            border
            border-white/10
            ">

              <p className="text-zinc-400 text-sm">
                Context Switches
              </p>

              <h3 className="
              text-3xl
              text-pink-400
              font-bold
              mt-2
              ">

                7

              </h3>

            </div>

            <div className="
            p-5
            rounded-2xl
            bg-white/5
            border
            border-white/10
            ">

              <p className="text-zinc-400 text-sm">
                CPU Utilization
              </p>

              <h3 className="
              text-3xl
              text-yellow-300
              font-bold
              mt-2
              ">

                92%

              </h3>

            </div>

          </div>

        </div>

      </motion.div>
    </Reveal>
      

      {/* BACKGROUND GLOW */}

      <div className="
      absolute
      w-[700px]
      h-[700px]
      rounded-full
      bg-cyan-500/10
      blur-3xl
      right-[-200px]
      top-[50px]
      "></div>

    </motion.section>
  );
}

export default HeroSection;

