function BackgroundEffects() {

  return (

    <>

      {/* GRID */}

      <div

        className="
        absolute
        inset-0
        opacity-[0.04]
        "

        style={{

          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,

          backgroundSize: "80px 80px",

        }}

      ></div>

      {/* CYAN GLOW */}

      <div className="
      absolute
      top-[-200px]
      left-[-200px]
      w-[500px]
      h-[500px]
      rounded-full
      bg-cyan-500/20
      blur-3xl
      "></div>

      {/* PURPLE GLOW */}

      <div className="
      absolute
      bottom-[-200px]
      right-[-200px]
      w-[500px]
      h-[500px]
      rounded-full
      bg-purple-500/20
      blur-3xl
      "></div>

    </>
  );
}

export default BackgroundEffects;