import { cardStyle } from "../styles/panelStyles";

function ProcessCard({
  process,
  showPriority = false,
}) {

  return (

    <div className={cardStyle}>

      <h1 className="text-2xl font-bold mb-2">
        {process.pid}
      </h1>

      <p className="text-slate-300">
        AT: {process.arrivalTime}
      </p>

      <p className="text-slate-300">
        BT: {process.burstTime}
      </p>
        {
        showPriority && (

        <p>
         PR: {process.priority}
        </p>

  )
}
    </div>
  );
}

export default ProcessCard;