import Reveal from "./Reveal";
function Testimonials() {

  const reviews = [

    {
      name: "Aarav",
      role: "CSE Student",
      text:
        "Finally understood page replacement after seeing it visually instead of memorizing theory.",
    },

    {
      name: "Rohan",
      role: "3rd Year Student",
      text:
        "Disk scheduling algorithms finally make sense. Interactive learning helped a lot.",
    },

    {
      name: "Mehak",
      role: "OS Enthusiast",
      text:
        "Feels more like playing a strategy game than studying operating systems.",
    },

  ];

  return (

    <section className="
    px-20
    py-28
    ">
<Reveal>
      {/* HEADER */}

      <div className="text-center mb-20">

        <p className="
        text-cyan-400
        text-lg
        mb-4
        ">

          Learner Feedback

        </p>

        <h1 className="
        text-6xl
        font-black
        ">

          What Students Say

        </h1>

      </div>

      </Reveal>

      {/* CARDS */}
<Reveal delay={0.2}>
      <div className="
      grid
      grid-cols-1
lg:grid-cols-3
      gap-8
      ">

        {reviews.map((review, index) => (

          <div
            key={index}
            className="
            rounded-[32px]
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
            p-8
            hover:-translate-y-2
            transition-all
            "
          >

            {/* QUOTE */}

            <div className="
            text-6xl
            text-cyan-400
            leading-none
            ">

              “

            </div>

            {/* TEXT */}

            <p className="
            mt-6
            text-zinc-300
            text-lg
            leading-relaxed
            ">

              {review.text}

            </p>

            {/* USER */}

            <div className="
            mt-10
            flex
            items-center
            gap-4
            ">

              <div className="
              w-14
              h-14
              rounded-full
              bg-cyan-400/20
              border
              border-cyan-400/20
              flex
              items-center
              justify-center
              text-xl
              ">

                👤

              </div>

              <div>

                <h3 className="
                font-bold
                text-lg
                ">

                  {review.name}

                </h3>

                <p className="
                text-zinc-500
                ">

                  {review.role}

                </p>

              </div>

            </div>

          </div>

        ))}

      </div>
</Reveal>
    </section>
  );
}

export default Testimonials;
