import LoginHero from "../home/components/LoginHero";

import LoginCard from "../home/components/LoginCard";

import BackgroundEffects from "../home/components/BackgroundEffects";

function Login() {

  return (

    <div className="
    min-h-screen
    bg-[#020617]
    text-white
    overflow-hidden
    relative
    ">

      <BackgroundEffects />

      <div className="
      relative
      z-10
      min-h-screen
      grid
      grid-cols-1
      lg:grid-cols-2
      ">

        <LoginHero />

        <LoginCard />

      </div>

    </div>
  );
}

export default Login;