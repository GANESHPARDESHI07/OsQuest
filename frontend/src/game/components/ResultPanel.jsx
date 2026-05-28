function ResultPanel({ message }) {

  if (!message) return null;

  return (

    <div
      className="
      rounded-xl
      border border-cyan-400/20
      bg-white/5
      px-5 py-4
      text-xl font-semibold
      backdrop-blur-sm
      "
    >
      {message}
    </div>

  );
}

export default ResultPanel;