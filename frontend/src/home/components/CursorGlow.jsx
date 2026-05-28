
import { useEffect, useState } from "react";

function CursorGlow() {

  const [position, setPosition] = useState({

    x: 0,
    y: 0,

  });

  useEffect(() => {

    const move = (e) => {

      setPosition({

        x: e.clientX,
        y: e.clientY,

      });
    };

    window.addEventListener("mousemove", move);

    return () => {

      window.removeEventListener("mousemove", move);
    };

  }, []);

  return (

    <div

      className="
      fixed
      pointer-events-none
      z-0
      w-[400px]
      h-[400px]
      rounded-full
      blur-3xl
      bg-cyan-500/10
      transition-all
      duration-300
      "

      style={{

        left: position.x - 200,
        top: position.y - 200,

      }}

    ></div>
  );
}

export default CursorGlow;
