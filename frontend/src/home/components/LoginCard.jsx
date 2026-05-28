import { User, ArrowRight } from "lucide-react";

import { useState } from "react";

import { useNavigate } from "react-router-dom";

function LoginCard() {

  const [name, setName] = useState("");

  const navigate = useNavigate();

  const handleStart = () => {

    if (!name.trim()) return;

    localStorage.setItem(

      "osquest-user",
      name

    );

    navigate("/home");
  };

  return (

    <div className="
    flex
    items-center
    justify-center
    p-8
    lg:p-20
    ">

      <div className="
      w-full
      max-w-xl
      rounded-[40px]
      border
      border-cyan-500/20
      bg-white/5
      backdrop-blur-xl
      shadow-2xl
      shadow-cyan-500/10
      p-10
      lg:p-14
      ">

        {/* TOP */}

        <div className="
        mb-12
        ">

          <div className="
          inline-flex
          items-center
          gap-3
          px-5
          py-2
          rounded-full
          bg-cyan-500/10
          border
          border-cyan-500/20
          text-cyan-300
          text-sm
          mb-8
          ">

            OSQuest Access Portal

          </div>

          <h2 className="
          text-4xl
          font-black
          tracking-tight
          leading-tight
          ">

            Welcome Back

          </h2>

          <p className="
          mt-4
          text-zinc-400
          text-lg
          leading-relaxed
          ">

            Enter your codename to continue
            your OS learning journey.

          </p>

        </div>

        {/* INPUT */}

        <div className="mb-10">

          <label className="
          text-sm
          text-zinc-500
          uppercase
          tracking-widest
          ">

            Codename

          </label>

          <div className="
          mt-4
          flex
          items-center
          gap-4
          rounded-2xl
          border
          border-zinc-700
          bg-black/30
          px-6
          h-[75px]
          focus-within:border-cyan-400
          transition-all
          ">

            <User
              size={24}
              className="text-zinc-500"
            />

            <input

              type="text"

              placeholder="Enter your codename"

              value={name}

              onChange={(e) =>
                setName(e.target.value)
              }

              className="
              bg-transparent
              outline-none
              w-full
              text-xl
              placeholder:text-zinc-600
              "

            />

          </div>

        </div>

        {/* BUTTONS */}

        <div className="
        flex
        flex-col
        gap-5
        ">

          <button

            onClick={handleStart}

            className="
            h-[75px]
            rounded-2xl
            bg-cyan-400
            text-black
            font-black
            text-xl
            flex
            items-center
            justify-center
            gap-3
            hover:scale-[1.02]
            active:scale-[0.98]
            transition-all
            shadow-lg
            shadow-cyan-500/30
            "

          >

            Start Journey

            <ArrowRight size={24} />

          </button>

          <button

            onClick={() => {

              localStorage.setItem(

                "osquest-user",
                "Guest"

              );

              navigate("/home");
            }}

            className="
            h-[75px]
            rounded-2xl
            border
            border-zinc-700
            bg-white/5
            text-white
            font-bold
            text-lg
            hover:border-cyan-400
            hover:bg-cyan-500/5
            transition-all
            "

          >

            Continue as Guest

          </button>

        </div>

        {/* FOOTER */}

        <div className="
        mt-10
        pt-8
        border-t
        border-white/10
        text-zinc-500
        text-center
        text-sm
        ">

          Interactive Operating System
          Learning Platform

        </div>

      </div>

    </div>
  );
}

export default LoginCard;