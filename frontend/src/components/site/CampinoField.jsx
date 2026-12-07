import { useRef, useState } from "react";
import { Dribbble, Goal, Volleyball } from "lucide-react";
import { CampinoFieldModel } from "./CampinoFieldModel";
import { controlFocus } from "./InternalPage";

export const CAMPINO_SPORTS = [
  { id: "football", label: "Calcetto", Icon: Goal, line: "#FAF8F5" },
  { id: "volleyball", label: "Pallavolo", Icon: Volleyball, line: "#FFF08A" },
  { id: "basketball", label: "Pallacanestro", Icon: Dribbble, line: "#FFB877" },
];

const MIN_ROTATION = -29;
const MAX_ROTATION = 60;
const initialRotation = 0;
const clampRotation = (rotation) => Math.min(MAX_ROTATION, Math.max(MIN_ROTATION, rotation));
const rotationSteps = { ArrowLeft: -12, ArrowDown: -12, ArrowRight: 12, ArrowUp: 12 };

export function CampinoField({ sport, onChange }) {
  const [rotation, setRotation] = useState(initialRotation);
  const drag = useRef(null);

  const startDrag = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    const turning = event.pointerType !== "touch";
    drag.current = {
      pointerId: event.pointerId, x: event.clientX, y: event.clientY, rotation, turning,
    };
    if (turning) event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event) => {
    const gesture = drag.current;
    if (gesture?.pointerId !== event.pointerId) return;

    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.turning) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
      if (Math.abs(dy) >= Math.abs(dx)) {
        drag.current = null;
        return;
      }
      gesture.turning = true;
    }

    const sensitivity = event.pointerType === "touch" ? .48 : .32;
    setRotation(clampRotation(Math.round(gesture.rotation + dx * sensitivity)));
  };

  const endDrag = (event) => {
    if (drag.current?.pointerId === event.pointerId) drag.current = null;
  };

  const rotateWithKeyboard = (event) => {
    const { key } = event;
    const step = rotationSteps[key];
    if (typeof step !== "number" && key !== "Home" && key !== "End") return;
    event.preventDefault();
    if (key === "Home") setRotation(MIN_ROTATION);
    else if (key === "End") setRotation(MAX_ROTATION);
    else setRotation((value) => clampRotation(value + step));
  };
  const rotationLabel = rotation === initialRotation
    ? "Vista a tre quarti"
    : Math.abs(rotation) + (rotation < 0 ? " gradi a sinistra" : " gradi a destra");

  return (
    <section aria-labelledby="campino-sport-title" className="min-w-0 md:rounded-3xl md:border-2 md:border-[#19191B] md:bg-white md:p-5 md:shadow-[6px_6px_0_#D8CFC2] xl:p-6">
      <div>
        <h2 id="campino-sport-title" className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl md:text-2xl xl:text-3xl">
          Scegli lo sport
        </h2>
        <div role="group" aria-labelledby="campino-sport-title" className="mt-4 flex flex-wrap gap-1.5 min-[1440px]:gap-2">
          {CAMPINO_SPORTS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === sport.id}
              onClick={() => {
                if (sport.id === id) return;
                setRotation(initialRotation);
                onChange(id);
              }}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#19191B] px-2.5 text-[13px] font-bold transition-colors aria-pressed:bg-[#19191B] aria-pressed:text-white motion-reduce:transition-none min-[1440px]:px-3 min-[1440px]:text-sm ${controlFocus}`}
            >
              <Icon aria-hidden="true" size={16} />
              {label}
            </button>
          ))}
        </div>
      </div>
      <figure className="mt-4 w-full overflow-hidden rounded-2xl border border-[#D8D2C9] bg-[#F4EEE5]">
        <div
          className={`select-none [touch-action:pan-y_pinch-zoom] focus-visible:outline-offset-[-4px] [@media(pointer:fine)]:cursor-grab [@media(pointer:fine)]:active:cursor-grabbing ${controlFocus}`}
          data-testid="campino-orbit"
          role="slider"
          tabIndex={0}
          aria-label={`Angolazione del campo di ${sport.label.toLowerCase()}`}
          aria-valuemin={MIN_ROTATION}
          aria-valuemax={MAX_ROTATION}
          aria-valuenow={rotation}
          aria-valuetext={rotationLabel}
          onKeyDown={rotateWithKeyboard}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
        >
          <CampinoFieldModel sport={sport} sports={CAMPINO_SPORTS} rotation={rotation} />
        </div>
      </figure>
    </section>
  );
}
