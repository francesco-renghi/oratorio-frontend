import { motion, useReducedMotion } from "framer-motion";

const pitch = Math.PI * .24;
const viewWidth = 640;
const viewHeight = 425;
const perimeter = [[-14, -8], [14, -8], [14, 8], [-14, 8]];
const ground = -.8;
const fieldCorners = perimeter.flatMap(([x, z]) => [[x, ground, z], [x * .978, 2.85, z * .961]]);

const blend = (a, b, t) => a.map((value, i) => value + (b[i] - value) * t);
const rectangle = (x1, z1, x2, z2, y = 0) => [[x1, y, z1], [x2, y, z1], [x2, y, z2], [x1, y, z2]];
const arc = (x, z, rx, rz, first = 0, last = 2 * Math.PI, y = 0) =>
  Array.from({ length: 33 }, (_, i) => {
    const angle = first + (last - first) * i / 32;
    return [x + Math.cos(angle) * rx, y, z + Math.sin(angle) * rz];
  });

function camera(rotation) {
  const yaw = (rotation - 34) * Math.PI / 180;
  const sinYaw = Math.sin(yaw), cosYaw = Math.cos(yaw);
  const sinPitch = Math.sin(pitch), cosPitch = Math.cos(pitch);
  const orbitDepth = ([x, , z]) => x * sinYaw + z * cosYaw;
  const perspective = ([x, y, z]) => {
    const depth = orbitDepth([x, y, z]);
    const scale = 62 / (62 - depth * cosPitch - y * sinPitch);
    return [(x * cosYaw - z * sinYaw) * scale, (depth * sinPitch - y * cosPitch) * scale];
  };

  // Inquadra l’intera recinzione in ogni angolazione, indipendentemente dallo sport.
  const projectedCorners = fieldCorners.map(perspective);
  const xs = projectedCorners.map(([x]) => x);
  const ys = projectedCorners.map(([, y]) => y);
  const left = Math.min(...xs), right = Math.max(...xs);
  const top = Math.min(...ys), bottom = Math.max(...ys);
  const zoom = Math.min((viewWidth - 56) / (right - left), (viewHeight - 70) / (bottom - top));
  const position = (point) => {
    const [x, y] = perspective(point);
    return [
      viewWidth / 2 + (x - (left + right) / 2) * zoom,
      viewHeight / 2 - 2 + (y - (top + bottom) / 2) * zoom,
    ].map((value) => Math.round(value * 10) / 10).join(",");
  };

  return { project: (points) => points.map(position).join(" "), orbitDepth };
}

function Mesh({ project, corners: [a, b, c, d], columns, rows, ink, width = 0.75 }) {
  return (
    <g fill="none" stroke={ink} strokeWidth={width}>
      {Array.from({ length: columns + 1 }, (_, i) => (
        <polyline key={"vertical-" + i} points={project([blend(a, b, i / columns), blend(d, c, i / columns)])} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <polyline key={"horizontal-" + i} points={project([blend(a, d, i / rows), blend(b, c, i / rows)])} />
      ))}
    </g>
  );
}

function Deck({ project }) {
  return (
    <>
      <polygon points={project(rectangle(-14.65, -8.45, 14.65, 8.65, ground))} fill="#4B4B53" opacity=".24" filter="url(#campino-deck-shadow)" />
      {perimeter.map(([x, z], i) => {
        const [nextX, nextZ] = perimeter[(i + 1) % perimeter.length];
        return (
          <polygon
            key={i}
            points={project([[x, 0, z], [nextX, 0, nextZ], [nextX, ground, nextZ], [x, ground, z]])}
            fill={i % 2 ? "#9A9992" : "#848684"}
          />
        );
      })}
      <polygon points={project(rectangle(-14, -8, 14, 8))} fill="#C1BDB2" stroke="#ECE7DC" strokeWidth="1.5" />
      <polygon points={project(rectangle(-13.55, -7.55, 13.55, 7.55))} fill="url(#campino-apron)" />
      <polygon points={project(rectangle(-12.4, -6.85, 12.4, 6.85))} fill="url(#campino-surface)" />
      <polygon points={project(rectangle(-13.55, -7.55, 13.55, 7.55))} fill="url(#campino-grain)" opacity=".55" />
    </>
  );
}

function Fence({ project, a, b, foreground }) {
  const height = 2.85;
  const length = Math.hypot(a[0] - b[0], a[2] - b[2]);
  const panels = Math.round(length / 3.5);
  const top = ([x, , z]) => [x, height, z];
  return (
    <g opacity={foreground ? ".5" : ".88"} strokeLinecap="round">
      {Array.from({ length: panels }, (_, i) => {
        const first = blend(a, b, i / panels);
        const next = blend(a, b, (i + 1) / panels);
        const topFirst = top(first);
        const topNext = top(next);
        return (
          <g key={i}>
            <polygon points={project([first, next, topNext, topFirst])} fill="#E9EBE8" fillOpacity=".14" />
            <Mesh project={project} corners={[first, next, topNext, topFirst]} columns={6} rows={6} ink="#626C69" />
            <polyline points={project([first, next, topNext, topFirst, first])} fill="none" stroke="#424E4B" strokeWidth="2.8" />
            <polyline points={project([topNext, topFirst, first])} fill="none" stroke="#A8B1AD" strokeWidth="1.3" />
          </g>
        );
      })}
    </g>
  );
}

const courtEnd = 11.9;
const courtSide = 6.5;
const volleyballEnd = 8.9;
const volleyballSide = 4.55;
const footballAreaSide = 3.1;
const transverseLine = (x, from, to) => [[x, 0, from], [x, 0, to]];
const areaLines = (end, innerEnd, side) => [[end, 0, -side], [innerEnd, 0, -side], [innerEnd, 0, side], [end, 0, side]];

function sportMarkings(kind, activeKind) {
  const volleyballActive = activeKind === "volleyball";
  if (kind === "volleyball") {
    const [first, second, third, fourth] = rectangle(-volleyballEnd, -volleyballSide, volleyballEnd, volleyballSide);
    if (volleyballActive) {
      return [
        [first, second, third, fourth, first],
        ...[-2.95, 0, 2.95].map((x) => transverseLine(x, -volleyballSide, volleyballSide)),
      ];
    }

    // I lati corti coincidono in parte con le aree del calcetto.
    return [
      [first, second], [third, fourth],
      ...[-volleyballEnd, volleyballEnd].flatMap((x) => [
        transverseLine(x, -volleyballSide, -footballAreaSide),
        transverseLine(x, footballAreaSide, volleyballSide),
      ]),
      ...[-2.95, 2.95].map((x) => transverseLine(x, -volleyballSide, volleyballSide)),
    ];
  }

  // Calcetto e pallacanestro condividono perimetro, mezzeria e cerchio.
  const sharedKind = volleyballActive ? "football" : activeKind;
  const markings = kind === sharedKind ? [
    [...rectangle(-courtEnd, -courtSide, courtEnd, courtSide), [-courtEnd, 0, -courtSide]],
    arc(0, 0, 1.8, 1.8),
    ...(volleyballActive ? [
      transverseLine(0, -courtSide, -volleyballSide),
      transverseLine(0, volleyballSide, courtSide),
    ] : [transverseLine(0, -courtSide, courtSide)]),
  ] : [];

  for (const side of [-1, 1]) {
    if (kind === "football") {
      const area = areaLines(side * courtEnd, side * volleyballEnd, footballAreaSide);
      markings.push(...(volleyballActive ? [area.slice(0, 2), area.slice(2)] : [area]));
    } else {
      const start = side * Math.PI / 2;
      const curve = arc(side * 10.6, 0, 4.65, 4.65, start, start + Math.PI);
      markings.push(
        areaLines(side * courtEnd, side * 7.2, 2.05),
        [[side * courtEnd, 0, curve[0][2]], ...curve, [side * courtEnd, 0, curve[curve.length - 1][2]]],
      );
    }
  }
  return markings;
}

function SportLines({ project, kind, color, activeKind }) {
  const active = kind === activeKind;
  const markings = sportMarkings(kind, activeKind).map((line) => `M${project(line)}`).join(" ");
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      {/* Colora tutto il tracciato sopra il bordo, anche dove le strisce si incrociano. */}
      {active && <path d={markings} stroke="#39393E" strokeWidth="6.25" />}
      <path
        data-sport-lines={kind}
        d={markings}
        stroke={color}
        strokeWidth={active ? 3.65 : 1.6}
        opacity={active ? 1 : .3}
      />
    </g>
  );
}

function GoalFrame({ project, side }) {
  const front = side * 11.9;
  const back = side * 13.05;
  const post = (x, y, z) => [x, y, z];
  const mouth = [post(front, 0, -1.6), post(front, 1.72, -1.6), post(front, 1.72, 1.6), post(front, 0, 1.6)];
  const rear = [post(back, 0, -1.6), post(back, 1.15, -1.6), post(back, 1.15, 1.6), post(back, 0, 1.6)];
  return (
    <>
      <polygon points={project(rectangle(front, -1.7, back + side * .25, 1.7))} fill="#152820" opacity=".58" />
      <Mesh project={project} corners={rear} columns={4} rows={8} ink="#B8C6B9" />
      <Mesh project={project} corners={[mouth[1], mouth[2], rear[2], rear[1]]} columns={6} rows={3} ink="#DBE3D7" />
      <Mesh project={project} corners={[mouth[0], rear[0], rear[1], mouth[1]]} columns={3} rows={5} ink="#CCD7CB" />
      <Mesh project={project} corners={[mouth[3], rear[3], rear[2], mouth[2]]} columns={3} rows={5} ink="#CCD7CB" />
      <polyline points={project(mouth)} fill="none" stroke="#FAF8F5" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function VolleyballNet({ project }) {
  return (
    <>
      <polygon points={project(rectangle(-.08, -5.15, .55, 5.15))} fill="#172D22" opacity=".55" />
      <polygon points={project([[0, 1.33, -4.82], [0, 1.33, 4.82], [0, 2.48, 4.82], [0, 2.48, -4.82]])} fill="#2A423C" opacity=".3" />
      <Mesh project={project} corners={[[0, 1.33, -4.82], [0, 1.33, 4.82], [0, 2.48, 4.82], [0, 2.48, -4.82]]} columns={26} rows={5} ink="#DAE8DC" width=".7" />
      <polyline points={project([[0, 2.48, -5.2], [0, 2.48, 5.2]])} stroke="#FAF8F5" strokeWidth="3" />
      {[-5.2, 5.2].map((z) => (
        <g key={z} fill="none" strokeLinecap="round">
          <polyline points={project([[0, 0, z], [0, 2.68, z]])} stroke="#243832" strokeWidth="7" />
          <polyline points={project([[0, .14, z], [0, 1.7, z]])} stroke="#009FE3" strokeWidth="4" />
        </g>
      ))}
    </>
  );
}

function Basket({ project, side }) {
  const support = side * 12.62;
  const board = side * 10.98;
  const hoop = side * 10.35;
  const ring = arc(hoop, 0, .47, .47, 0, Math.PI * 2, 2.67);
  const net = arc(hoop, 0, .29, .29, 0, Math.PI * 2, 2.29);
  return (
    <>
      <polygon points={project(rectangle(hoop, -.45, support + side * .18, .45))} fill="#152820" opacity=".55" />
      <polyline points={project([[support, 0, 0], [support, 2.55, 0], [board, 3.12, 0]])} fill="none" stroke="#34463E" strokeWidth="6" strokeLinecap="round" />
      <polyline points={project([[support, .15, 0], [support, 1.2, 0]])} stroke="#F39200" strokeWidth="6" strokeLinecap="round" />
      <polygon points={project([[board, 2.48, -.98], [board, 2.48, .98], [board, 3.57, .98], [board, 3.57, -.98]])} fill="#D5EBE5" fillOpacity=".75" stroke="#FAF8F5" strokeWidth="2" />
      <polyline points={project([[board, 2.7, -.34], [board, 2.7, .34], [board, 3.02, .34], [board, 3.02, -.34], [board, 2.7, -.34]])} fill="none" stroke="#FAF8F5" strokeWidth="1.2" />
      <g fill="none" stroke="#FAF8F5" strokeWidth=".8" opacity=".85">
        {Array.from({ length: 8 }, (_, i) => <polyline key={i} points={project([ring[i * 4], net[i * 4], ring[(i * 4 + 4) % 32]])} />)}
        <polyline points={project(net)} />
      </g>
      <polyline points={project(ring)} fill="none" stroke="#FFB23D" strokeWidth="2.4" />
    </>
  );
}

export function CampinoFieldModel({ sport, sports, rotation }) {
  const { project, orbitDepth } = camera(rotation);
  const reducedMotion = useReducedMotion();
  const fences = perimeter.map(([x, z], i) => {
    const [nextX, nextZ] = perimeter[(i + 1) % perimeter.length];
    const a = [x * .978, 0, z * .961];
    const b = [nextX * .978, 0, nextZ * .961];
    return { a, b, foreground: orbitDepth(blend(a, b, .5)) > 0, key: i };
  });
  const ends = [-1, 1].sort((a, b) => orbitDepth([a * 12, 0, 0]) - orbitDepth([b * 12, 0, 0]));
  const Equipment = sport.id === "football" ? GoalFrame : Basket;

  return (
    <svg
      viewBox={`0 0 ${viewWidth} ${viewHeight}`}
      role="img"
      aria-labelledby="campino-field-title"
      className="block h-auto w-full"
      data-sport={sport.id}
      data-rotation={rotation}
    >
      <title id="campino-field-title">Modello tridimensionale indicativo del campo in resina per {sport.label.toLowerCase()}</title>
      <defs>
        <linearGradient id="campino-stage" x1="30%" y1="0%" x2="72%" y2="100%">
          <stop stopColor="#E1F0F6" />
          <stop offset="1" stopColor="#F4EEE5" />
        </linearGradient>
        <linearGradient id="campino-apron" x2="85%" y2="100%">
          <stop stopColor="#E69A79" />
          <stop offset="1" stopColor="#B8584D" />
        </linearGradient>
        <linearGradient id="campino-surface" x2="95%" y2="100%">
          <stop stopColor="#63B9E4" />
          <stop offset="1" stopColor="#3989C0" />
        </linearGradient>
        <pattern id="campino-grain" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M1 1h.6M4 3h.7M2 5h.55" stroke="#F1ECE0" strokeOpacity=".24" strokeLinecap="round" />
        </pattern>
        <filter id="campino-deck-shadow" x="-.18" y="-.45" width="1.36" height="1.9" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <rect width={viewWidth} height={viewHeight} fill="url(#campino-stage)" />
      <Deck project={project} />
      {fences.filter(({ foreground }) => !foreground).map(({ key, ...fence }) => <Fence key={key} project={project} {...fence} />)}
      {sports.filter(({ id }) => id !== sport.id).map(({ id, line }) => (
        <SportLines key={id} project={project} kind={id} color={line} activeKind={sport.id} />
      ))}
      <motion.g key={sport.id} initial={reducedMotion ? false : { opacity: .38 }} animate={{ opacity: 1 }} transition={{ duration: .19 }}>
        <SportLines project={project} kind={sport.id} color={sport.line} activeKind={sport.id} />
        {sport.id === "volleyball" ? <VolleyballNet project={project} /> : ends.map((side) => (
          <Equipment key={side} project={project} side={side} />
        ))}
      </motion.g>
      {fences.filter(({ foreground }) => foreground).map(({ key, ...fence }) => <Fence key={key} project={project} {...fence} />)}
    </svg>
  );
}
