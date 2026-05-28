import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import tree from "../assets/trees/tree.png";
import player from "../assets/player/player.png";
import building from "../assets/building/building.png";

function GameMap() {
  const navigate = useNavigate();

  const [position, setPosition] = useState({
    x: 80,
    y: 300,
  });

  const [activeLab, setActiveLab] = useState("");

  // BUILDINGS
  const buildings = [
    {
      name: "CPU LAB",
      x: 590,
      y: 5,
      width: 260,
      height: 170,
      route: "/cpu-lab",
    },
    {
      name: "MEM LAB",
      x: 1100,
      y: 230,
      width: 240,
      height: 260,
      route: "/memory-lab",
    },
    {
      name: "DISK LAB",
      x: 590,
      y: 560,
      width: 280,
      height: 140,
      route: "/disk-lab",
    },
  ];

  // PLAYER MOVEMENT
  useEffect(() => {
    const handleKeyDown = (e) => {
      setPosition((prev) => {
        let newX = prev.x;
        let newY = prev.y;

        const speed = 15;

        if (e.key === "ArrowUp") newY -= speed;
        if (e.key === "ArrowDown") newY += speed;
        if (e.key === "ArrowLeft") newX -= speed;
        if (e.key === "ArrowRight") newX += speed;

        // SCREEN LIMITS
        newX = Math.max(0, Math.min(window.innerWidth - 60, newX));
        newY = Math.max(0, Math.min(window.innerHeight - 60, newY));

        // COLLISION DETECTION
        let currentLab = "";

        buildings.forEach((building) => {
          const isNear =
            newX < building.x + building.width &&
            newX + 50 > building.x &&
            newY < building.y + building.height &&
            newY + 50 > building.y;

          if (isNear) {
            currentLab = building.name;

            if (e.key === "Enter") {
              navigate(building.route);
            }
          }
        });

        setActiveLab(currentLab);

        return {
          x: newX,
          y: newY,
        };
      });
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [navigate]);

  return (
    <div
      className="
      relative
      w-screen
      h-screen
      overflow-hidden
      bg-gradient-to-br
      from-[#3E7C45]
      via-[#2F6B3A]
      to-[#1F4D2B]
    "
    >
      {/* GRASS TEXTURE */}
      <div
        className="
          absolute
          inset-0
          opacity-20
          pointer-events-none
        "
        style={{
          backgroundImage: "url('/textures/grass-texture.png')",
          backgroundSize: "300px",
        }}
      ></div>

      {/* LIGHTING OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/20 pointer-events-none"></div>

      {/* AMBIENT LIGHTS */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-white/10 blur-3xl rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-green-300/10 blur-3xl rounded-full"></div>

      {/* TERRAIN PATCHES */}
      <div className="absolute top-[100px] left-[200px] w-[300px] h-[300px] bg-green-900/10 blur-3xl rounded-full"></div>

      <div className="absolute bottom-[50px] right-[300px] w-[250px] h-[250px] bg-lime-200/5 blur-3xl rounded-full"></div>

      {/* CINEMATIC VIGNETTE */}
      <div
        className="absolute inset-0 pointer-events-none bg-black/10"
        style={{
          maskImage:
            "radial-gradient(circle at center, transparent 45%, black 100%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, transparent 45%, black 100%)",
        }}
      ></div>

      {/* GAME TITLE */}
      <div className="absolute top-6 left-6 z-50">
        <h1 className="text-white text-5xl font-black tracking-[8px] drop-shadow-2xl">
          OS QUEST
        </h1>

        <p className="text-white/70 text-lg mt-2">
          Explore the Operating System Campus
        </p>
      </div>

      {/* MAIN ROAD */}
      <div
        className="
        absolute
        top-[300px]
        left-0
        w-[720px]
        h-[60px]
        bg-gray-700
        border-y-4
        border-gray-500
        shadow-inner
        shadow-[0_4px_20px_rgba(0,0,0,0.25)]
      "
      >
        <div className="absolute top-1/2 left-0 w-full border-t-4 border-dashed border-yellow-300 opacity-70"></div>
      </div>

      {/* LOWER ROAD */}
      <div
        className="
        absolute
        top-[353px]
        left-0
        w-[680px]
        h-[60px]
        bg-gray-700
        border-y-4
        border-gray-500
        shadow-inner
        shadow-[0_4px_20px_rgba(0,0,0,0.25)]
      "
      >
        <div className="absolute top-1/2 left-0 w-full border-t-4 border-dashed border-yellow-300 opacity-70"></div>
      </div>

      {/* TOP ROAD */}
      <div
        className="
        absolute
        top-[40px]
        left-[690px]
        w-[80px]
        h-[290px]
        bg-gray-700
        border-x-4
        border-gray-500
        shadow-inner
        shadow-[0_4px_20px_rgba(0,0,0,0.25)]
      "
      >
        <div className="absolute top-1/2 left-0 w-full border-t-4 border-dashed border-yellow-300 opacity-70 rotate-90"></div>
      </div>

      {/* BOTTOM ROAD */}
      <div
        className="
        absolute
        top-[420px]
        left-[690px]
        w-[80px]
        h-[370px]
        bg-gray-700
        border-x-4
        border-gray-500
        shadow-inner
        shadow-[0_4px_20px_rgba(0,0,0,0.25)]
      "
      >
        <div className="absolute top-1/2 left-0 w-full border-t-4 border-dashed border-yellow-300 opacity-70 rotate-90"></div>
      </div>

      {/* RIGHT ROAD */}
      <div
        className="
        absolute
        top-[320px]
        left-[790px]
        w-[420px]
        h-[80px]
        bg-gray-700
        border-y-4
        border-gray-500
        shadow-inner
        shadow-[0_4px_20px_rgba(0,0,0,0.25)]
      "
      >
        <div className="absolute top-1/2 left-0 w-full border-t-4 border-dashed border-yellow-300 opacity-70"></div>
      </div>

      {/* ROUNDABOUT */}
      <div
        className="
        absolute
        top-[270px]
        left-[640px]
        w-[180px]
        h-[180px]
        rounded-full
        bg-gradient-to-br
        from-gray-600
        to-gray-900
        border-[12px]
        border-gray-900
        shadow-2xl
        flex
        items-center
        justify-center
      "
      >
        <div className="w-[90px] h-[90px] rounded-full bg-green-700 shadow-inner flex items-center justify-center">
          <div className="w-6 h-6 bg-green-300 rounded-full shadow-lg"></div>
        </div>
      </div>

      {/* TREES TOP */}
      {[
        { x: 120, y: 240, size: 60 },
        { x: 210, y: 241, size: 70 },
        { x: 300, y: 235, size: 58 },
        { x: 390, y: 241, size: 64 },
        { x: 480, y: 238, size: 72 },
        { x: 570, y: 242, size: 66 },
        { x: 650, y: 232, size: 62 },
        { x: 760, y: 235, size: 68 },
        { x: 860, y: 238, size: 60 },
        { x: 950, y: 243, size: 70 },
        { x: 1040, y: 236, size: 62 },
      ].map((treeData, index) => (
        <div
          key={index}
          className="absolute hover:scale-110 transition duration-300"
          style={{
            left: treeData.x,
            top: treeData.y,
          }}
        >
          <img
            src={tree}
            alt="tree"
            className="object-cover  drop-shadow-2xl"
            style={{
              width: treeData.size,
              height: treeData.size,
            }}
          />
        </div>
      ))}

      {/* TREES BOTTOM */}
      {[
        { x: 150, y: 385, size: 70 },
        { x: 240, y: 398, size: 60 },
        { x: 330, y: 378, size: 74 },
        { x: 420, y: 390, size: 62 },
        { x: 520, y: 382, size: 68 },
        { x: 620, y: 395, size: 60 },
        { x: 739, y: 384, size: 72 },
        { x: 820, y: 392, size: 64 },
        { x: 920, y: 378, size: 70 },
        { x: 1020, y: 389, size: 60 },
      ].map((treeData, index) => (
        <div
          key={index}
          className="absolute hover:scale-110 transition duration-300"
          style={{
            left: treeData.x,
            top: treeData.y,
          }}
        >
          <img
            src={tree}
            alt="tree"
            className="object-cover  drop-shadow-2xl"
            style={{
              width: treeData.size,
              height: treeData.size,
            }}
          />
        </div>
      ))}

      {/* CPU LAB */}
      <div
        className="
        absolute
        rounded-3xl
        overflow-hidden
        shadow-2xl
        border-4
        border-slate-700
        hover:scale-105
        hover:shadow-cyan-500/40
        transition-all
        duration-300
        flex
        items-center
        justify-center
      "
        style={{
          left: 590,
          top: 5,
          width: 320,
          height: 180,
        }}
      >
        <img
          src={building}
          alt="building"
          className="
          absolute
          inset-0
          w-full
          h-full
          object-cover 
          opacity-95
          drop-shadow-[0_20px_25px_rgba(0,0,0,0.45)]
          "
        />

        <div className="absolute inset-0 bg-black/5"></div>

        <div className="relative z-10 text-white text-3xl font-black tracking-widest">
          CPU LAB
        </div>
      </div>

      {/* MEMORY LAB */}
      <div
        className="
        absolute
        rounded-3xl
        overflow-hidden
        shadow-2xl
        border-4
        border-slate-700
        hover:scale-105
        hover:shadow-purple-500/40
        transition-all
        duration-300
        flex
        items-center
        justify-center
      "
        style={{
          left: 1100,
          top: 230,
          width: 320,
          height: 180,
        }}
      >
        <img
          src={building}
          alt="building"
          className="
          absolute
          inset-0
          w-full
          h-full
          object-cover 
          opacity-95
          drop-shadow-[0_20px_25px_rgba(0,0,0,0.45)]
          "
        />

        <div className="absolute inset-0 bg-black/5"></div>

        <div className="relative z-10 text-white text-3xl font-black tracking-widest text-center px-4">
          MEM LAB
        </div>
      </div>

      {/* DISK LAB */}
      <div
        className="
        absolute
        rounded-3xl
        overflow-hidden
        shadow-2xl
        border-4
        border-slate-700
        hover:scale-105
        hover:shadow-orange-500/40
        transition-all
        duration-300
        flex
        items-center
        justify-center
      "
        style={{
          left: 590,
          top: 560,
          width: 320,
          height: 180,
        }}
      >
        <img
          src={building}
          alt="building"
          className="
          absolute
          inset-0
          w-full
          h-full
          object-cover 
          opacity-95
          drop-shadow-[0_20px_25px_rgba(0,0,0,0.45)]
          "
        />

        <div className="absolute inset-0 bg-black/5"></div>

        <div className="relative z-10 text-white text-3xl font-black tracking-widest">
          DISK LAB
        </div>
      </div>

      {/* PLAYER */}
      <div
        className="
        absolute
        flex
        items-center
        justify-center
        w-[60px]
        h-[60px]
        rounded-full
        bg-blue-500/10
        backdrop-blur-md
        border-4
        border-white
        shadow-[0_0_15px_rgba(59,130,246,0.6)]
        transition-all
        duration-75
      "
        style={{
          left: position.x,
          top: position.y,
        }}
      >
        <img
          src={player}
          alt="player"
          className="w-full h-full object-cover rounded-full"
        />
      </div>

      {/* INTERACTION MESSAGE */}
      {activeLab && (
        <div
          className="
          absolute
          top-8
          left-1/2
          -translate-x-1/2
          bg-black/80
          backdrop-blur-md
          text-white
          px-8
          py-4
          rounded-2xl
          text-xl
          border
          border-white/20
          shadow-2xl
        "
        >
          Press ENTER to enter {activeLab}
        </div>
      )}
    </div>
  );
}

export default GameMap;