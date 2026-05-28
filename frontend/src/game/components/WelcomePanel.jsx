import { panelStyle } from "../styles/panelStyles";

function WelcomePanel({
  title,
  description,
}) {

  return (

    <div className={`${panelStyle} mb-8`}>

      <h2 className="text-4xl font-bold mb-3 tracking-tight">
  {title}
</h2>

<p className="text-slate-300 text-lg leading-relaxed">
  {description}
</p>
    </div>
  );
}

export default WelcomePanel;