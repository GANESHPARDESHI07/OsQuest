import { Cpu } from "lucide-react";

import TerminalBox from "./TerminalBox";

function LoginHero() {

  return (

    <div className="
    flex
    flex-col
    justify-center
    px-8
    lg:px-24
    py-20
    ">

      {/* LOGO */}

      <div className="
      flex
      items-center
      gap-5
      mb-14
      ">

        <div className="
        w-20
        h-20
        rounded-3xl
        border
        border-cyan-500/20
        bg-cyan-500/10
        flex
        items-center
        justify-center
        shadow-lg
        shadow-cyan-500/20
        ">

          <Cpu
            size={42}
            className="text-cyan-400"
          />

        </div>

        <div>

          <h1 className="
          text-5xl
          font-black
          tracking-tight
          ">

            OSQuest

          </h1>

          <p className="
          text-zinc-500
          text-lg
          mt-2
          ">

            Gamified OS Learning Platform

          </p>

        </div>

      </div>

      {/* HEADING */}

      <h2 className="
      text-6xl
      lg:text-6xl
      font-black
      leading-tight
      tracking-tight
      max-w-2xl
      ">

        MASTER

        <span className="
        block
        text-cyan-400
        ">

          OPERATING SYSTEMS

        </span>

      </h2>

      <p className="
      mt-8
      text-xl
      text-zinc-400
      leading-relaxed
      max-w-2xl
      ">

        Learn through interactive simulations,
        visualizations and gamified challenges.

      </p>

      <TerminalBox />

    </div>
  );
}

export default LoginHero;