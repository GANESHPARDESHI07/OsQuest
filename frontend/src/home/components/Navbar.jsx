
import { Cpu } from "lucide-react";

function Navbar() {

  const links = [

    "Home",
    "Modules",
    "Simulations",
    "Leaderboard",
    "Docs",

  ];

  return (

    <nav className="
    fixed
    top-0
    left-0
    w-full
    z-50
    backdrop-blur-xl
    bg-[#020617]/70
    border-b
    border-white/10
    ">

      <div className="
      px-20
      h-[90px]
      flex
      items-center
      justify-between
      ">

        {/* LOGO */}

        <div className="
        flex
        items-center
        gap-4
        ">

          <div className="
          w-14
          h-14
          rounded-2xl
          bg-cyan-400/10
          border
          border-cyan-400/20
          flex
          items-center
          justify-center
          shadow-lg
          shadow-cyan-500/20
          ">

            <Cpu
              size={30}
              className="text-cyan-400"
            />

          </div>

          <div>

            <h1 className="
            text-3xl
            font-black
            tracking-tight
            ">

              OSQuest

            </h1>

            <p className="
            text-sm
            text-zinc-500
            ">

              Interactive OS Learning

            </p>

          </div>

        </div>

        {/* NAV LINKS */}

        <div className="
        flex
        items-center
        gap-10
        ">

          {links.map((link, index) => (

            <a
              key={index}
              href="#"
              className="
              relative
              text-zinc-300
              text-lg
              hover:text-cyan-400
              transition-all
              after:absolute
              after:left-0
              after:-bottom-2
              after:w-0
              after:h-[2px]
              after:bg-cyan-400
              after:transition-all
              hover:after:w-full
              "
            >

              {link}

            </a>

          ))}

        </div>

        {/* CTA */}

        <button className="
        px-7
        py-3
        rounded-2xl
        bg-cyan-400
        text-black
        font-bold
        hover:scale-105
        active:scale-95
        transition-all
        shadow-lg
        shadow-cyan-500/30
        ">

          Start Learning

        </button>

      </div>

    </nav>
  );
}

export default Navbar;
