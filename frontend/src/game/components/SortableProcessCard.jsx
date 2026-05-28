import { useSortable } from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

import ProcessCard from "./ProcessCard";

function SortableProcessCard({
  process,
  showPriority = false,
}) {

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: process.pid,
  });

  const style = {
  transform: CSS.Transform.toString(transform),
  transition,
  cursor: "grab",
};
  return (

    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
    >
      <ProcessCard
  process={process}
  showPriority={showPriority}
/>
    </div>

  );
}

export default SortableProcessCard;