import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core";

import {
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";

import SortableProcessCard from "./SortableProcessCard";

function ProcessQueue({
  processes,
  handleDragEnd,
  showPriority = false,
}) {

  return (

    <div>

      <h2 className="text-4xl font-bold mb-5 tracking-tight">
        Arrange Processes
      </h2>

      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >

        <SortableContext
          items={processes.map((p) => p.pid)}
          strategy={horizontalListSortingStrategy}
        >

          <div className="flex flex-wrap gap-4">

            {
              processes.map((process) => (
                <SortableProcessCard
  process={process}
  showPriority={showPriority}
/>
              ))
            }

          </div>

        </SortableContext>

      </DndContext>

    </div>
  );
}

export default ProcessQueue;