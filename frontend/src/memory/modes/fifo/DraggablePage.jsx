import {
  useDraggable
}
from "@dnd-kit/core";

function DraggablePage({
  page
}) {

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
  } = useDraggable({

    id: "incoming-page",
  });

  const style = transform

    ? {
        transform:
          `translate3d(
            ${transform.x}px,
            ${transform.y}px,
            0
          )`
      }

    : undefined;

  return (

    <div

      ref={setNodeRef}

      style={style}

      {...listeners}
      {...attributes}

      className="
        w-20
        h-20
        rounded-2xl
        border
        border-cyan-400
        bg-cyan-500/20
        flex
        items-center
        justify-center
        text-4xl
        cursor-grab
        active:cursor-grabbing
        transition-all
        shadow-lg
      "
    >

      {page}

    </div>
  );
}

export default DraggablePage;