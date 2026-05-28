
const colorVariants = {

  cyan: {

    glow: "bg-cyan-400/10",

    iconBg: "bg-cyan-400/20",

    iconBorder: "border-cyan-400/30",

    title: "text-cyan-300",

    button: "bg-cyan-400",

    hover: "hover:border-cyan-400/40",

  },

  purple: {

    glow: "bg-purple-400/10",

    iconBg: "bg-purple-400/20",

    iconBorder: "border-purple-400/30",

    title: "text-purple-300",

    button: "bg-purple-400",

    hover: "hover:border-purple-400/40",

  },

  pink: {

    glow: "bg-pink-400/10",

    iconBg: "bg-pink-400/20",

    iconBorder: "border-pink-400/30",

    title: "text-pink-300",

    button: "bg-pink-400",

    hover: "hover:border-pink-400/40",

  },

  yellow: {

    glow: "bg-yellow-400/10",

    iconBg: "bg-yellow-400/20",

    iconBorder: "border-yellow-400/30",

    title: "text-yellow-300",

    button: "bg-yellow-400",

    hover: "hover:border-yellow-400/40",

  },

};

function ModuleCard({

  title,
  description,
  color,
  icon,

}) {

  const styles = colorVariants[color];

  return (

    <div className={`
    relative
    overflow-hidden
    rounded-[32px]
    border
    border-white/10
    bg-white/5
    backdrop-blur-xl
    p-8
    hover:-translate-y-3
    hover:scale-[1.02]
    transition-all
    duration-300
    group
    ${styles.hover}
    `}>

      {/* GLOW */}

      <div className={`
      absolute
      w-40
      h-40
      rounded-full
      blur-3xl
      -top-10
      -right-10
      opacity-0
      group-hover:opacity-100
      transition-all
      ${styles.glow}
      `}></div>

      {/* ICON */}

      <div className={`
      w-20
      h-20
      rounded-3xl
      border
      flex
      items-center
      justify-center
      text-4xl
      mb-8
      ${styles.iconBg}
      ${styles.iconBorder}
      `}>

        {icon}

      </div>

      {/* TITLE */}

      <h2 className={`
      text-3xl
      font-black
      ${styles.title}
      `}>

        {title}

      </h2>

      {/* DESCRIPTION */}

      <p className="
      mt-5
      text-zinc-400
      text-lg
      leading-relaxed
      ">

        {description}

      </p>

      {/* BUTTON */}

      <button className={`
      mt-8
      px-6
      py-3
      rounded-2xl
      text-black
      font-bold
      hover:scale-105
      active:scale-95
      transition-all
      ${styles.button}
      `}>

        Play Now

      </button>

    </div>
  );
}

export default ModuleCard;
