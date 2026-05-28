
function Footer() {

  return (

    <footer className="
    px-20
    py-16
    border-t
    border-white/10
    mt-20
    ">

      <div className="
      flex
      justify-between
      items-center
      ">

        {/* LEFT */}

        <div>

          <h1 className="
          text-4xl
          font-black
          text-cyan-400
          ">

            OSQuest

          </h1>

          <p className="
          mt-4
          text-zinc-500
          text-lg
          max-w-md
          ">

            Learn operating systems through interactive
            simulations, visualization and gamified labs.

          </p>

        </div>

        {/* RIGHT */}

        <div className="
        flex
        gap-10
        text-zinc-400
        text-lg
        ">

          <a href="#" className="hover:text-cyan-400">
            Home
          </a>

          <a href="#" className="hover:text-cyan-400">
            Modules
          </a>

          <a href="#" className="hover:text-cyan-400">
            Simulations
          </a>

          <a href="#" className="hover:text-cyan-400">
            Docs
          </a>

        </div>

      </div>

      {/* BOTTOM */}

      <div className="
      mt-16
      pt-8
      border-t
      border-white/10
      flex
      justify-between
      items-center
      text-zinc-600
      ">

        <p>

          © 2026 OSQuest. All rights reserved.

        </p>

        <div className="flex gap-6 text-2xl">

          <span className="hover:text-cyan-400 cursor-pointer">
            ⚡
          </span>

          <span className="hover:text-cyan-400 cursor-pointer">
            💻
          </span>

          <span className="hover:text-cyan-400 cursor-pointer">
            🚀
          </span>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
