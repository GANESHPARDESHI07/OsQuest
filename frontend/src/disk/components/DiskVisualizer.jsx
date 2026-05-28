import { motion }
from "framer-motion";

function DiskVisualizer({

  head,
  queue,
  path,

}) {

  const size = 350;

  const center = size / 2;

  const radius = 180;

  const maxTrack = 199;

  function getPosition(track) {

    const angle =
      (track / maxTrack)
      * 2
      * Math.PI;

    const x =
      center +
      radius * Math.cos(angle);

    const y =
      center +
      radius * Math.sin(angle);

    return { x, y };
  }

  function getRequestColor(request) {

    if (request.waitTime >= 3) {
      return "#ff0000";
    }

    switch(request.priority) {

      case "urgent":
        return "#ef4444";

      case "premium":
        return "#facc15";

      default:
        return "#06b6d4";
    }
  }

  function isStarving(waitTime) {

    return waitTime >= 3;
  }

  const headAngle =
    (head / maxTrack)
    * 2
    * Math.PI;

  const headX =
    center +
    radius * Math.cos(headAngle);

  const headY =
    center +
    radius * Math.sin(headAngle);

  return (

    <div className="
bg-black
rounded-xl
p-4
flex
justify-center
items-center
w-full
overflow-hidden
">

     <svg

viewBox={`0 0 ${size} ${size}`}
className="
w-full
max-w-[500px]
h-auto
"

>

        {/* BACKGROUND */}

        <defs>

          <radialGradient
            id="diskGlow"
          >

            <stop
              offset="0%"
              stopColor="#111827"
            />

            <stop
              offset="100%"
              stopColor="#000000"
            />

          </radialGradient>

        </defs>

        <rect
          width={size}
          height={size}
          fill="url(#diskGlow)"
        />

        {/* RINGS */}

        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="#444"
          strokeWidth="2"
          fill="none"
        />

        <circle
          cx={center}
          cy={center}
          r={140}
          stroke="#222"
          strokeWidth="1"
          fill="none"
        />

        <circle
          cx={center}
          cy={center}
          r={100}
          stroke="#222"
          strokeWidth="1"
          fill="none"
        />

        <circle
          cx={center}
          cy={center}
          r={60}
          stroke="#222"
          strokeWidth="1"
          fill="none"
        />

        {/* PATH HISTORY */}

        {path.map((track, index) => {

          if (index === 0)
            return null;

          const prev =
            getPosition(
              path[index - 1]
            );

          const current =
            getPosition(track);

          return (

            <motion.line

              key={index}

              x1={prev.x}
              y1={prev.y}

              x2={current.x}
              y2={current.y}

              stroke="#22c55e"

              strokeWidth="3"

              fill="none"

              opacity="0.8"

              initial={{
                pathLength: 0
              }}

              animate={{
                pathLength: 1
              }}

              transition={{
                duration: 0.5
              }}
            />

          );

        })}

        {/* REQUESTS */}

        {queue.map(request => {

          const { x, y } =
            getPosition(
              request.track
            );

          return (

            <g key={request.id}>

              <motion.circle

                cx={x}
                cy={y}

                r="10"

                fill={
                  getRequestColor(request)
                }

                initial={{
                  scale: 0
                }}

                animate={{

                  scale:
                    isStarving(
                      request.waitTime
                    )

                    ? [1, 1.4, 1]

                    : 1,

                }}

                transition={{

                  duration: 0.8,

                  repeat:
                    isStarving(
                      request.waitTime
                    )

                    ? Infinity
                    : 0,

                }}

                style={{

                  filter:
                  `drop-shadow(
                    0px 0px 10px
                    ${getRequestColor(request)}
                  )`

                }}
              />

              {/* TRACK LABEL */}

              <text

                x={x}
                y={y - 15}

                fill="white"

                fontSize="10s"

                textAnchor="middle"
              >
                {request.track}
              </text>

              {/* STARVING LABEL */}

              {isStarving(
                request.waitTime
              ) && (

                <text

                  x={x}
                  y={y + 28}

                  fill="#ff0000"

                  fontSize="8"

                  textAnchor="middle"
                >
                  STARVING
                </text>

              )}

            </g>

          );

        })}

        {/* HEAD ARM */}

        <motion.line

          x1={center}
          y1={center}

          x2={headX}
          y2={headY}

          stroke="#a855f7"

          strokeWidth="5"

          strokeLinecap="round"

          initial={false}

          animate={{

            x2: headX,
            y2: headY,

          }}

          transition={{

            duration: 0.6,
            ease: "easeInOut",

          }}
        />

        {/* CENTER */}

        <circle
          cx={center}
          cy={center}
          r="18"
          fill="#9333ea"
        />

        {/* HEAD LABEL */}

        <text

          x={center}
          y={center + 5}

          fill="white"

          fontSize="12"

          textAnchor="middle"
        >
          {head}
        </text>

      </svg>

    </div>
  );
}

export default DiskVisualizer;