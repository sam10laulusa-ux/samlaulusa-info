import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { demoPasses as passes } from "@/data/first-and-data-demo";

type Pass = (typeof passes)[number];
const downs = ["", "1st", "2nd", "3rd", "4th"];
function playLabel(play: Pass) {
  return `Q${play.quarter} · ${play.clock} · ${downs[play.down]} & ${play.distance}`;
}
function outcome(play: Pass) {
  if (play.result === "complete") return `Complete for ${play.yards} yards`;
  return play.result === "intercepted" ? "Intercepted" : "Incomplete";
}

const longest = passes.reduce(
  (best, p, i) => (p.yards > passes[best].yards ? i : best),
  0,
);

// Draw a 53⅓-yard field, with room behind the snap for screens.
const left = (p: Pass) => 50 + (100 * p.x) / (160 / 3);
const top = (p: Pass) => (100 * (38 - p.depth)) / 45;

export function PassingField({
  selected = longest,
  onSelect,
}: {
  selected?: number;
  onSelect?: (index: number) => void;
}) {
  const current = passes[selected];

  // Adjacent throws can share a touch target. Match a tap to the closest mark.
  function choose(event: React.MouseEvent<HTMLButtonElement>, i: number) {
    const field = event.currentTarget.parentElement;
    if (!field || !event.detail) return onSelect?.(i);
    const box = field.getBoundingClientRect();
    const distance = (p: Pass) =>
      Math.hypot(
        box.left + (box.width * left(p)) / 100 - event.clientX,
        box.top + (box.height * top(p)) / 100 - event.clientY,
      );
    const nearest = passes.reduce(
      (best, p, j) => (distance(p) < distance(passes[best]) ? j : best),
      i,
    );
    onSelect?.(nearest);
  }
  return (
    <div className="passing-field" aria-hidden={!onSelect}>
      <svg viewBox="0 0 600 450" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 45 }, (_, i) => {
          const y = 380 - (i - 5) * 10;
          return (
            <g key={i}>
              {i % 5 === 0 && (
                <path
                  d={`M0 ${y}H600`}
                  stroke="currentColor"
                  opacity={i === 5 ? 0.9 : 0.34}
                  strokeWidth={i === 5 ? 2 : 1}
                />
              )}
              <path
                d={`M0 ${y}h10 M240 ${y}h8 M352 ${y}h8 M590 ${y}h10`}
                stroke="currentColor"
                strokeWidth="1.5"
                opacity=".65"
              />
            </g>
          );
        })}
        {[0, 10, 20, 30].map((n) => (
          <g
            fill="currentColor"
            textAnchor="middle"
            fontSize="20"
            fontWeight="600"
            key={n}
          >
            <text x="38" y={369 - n * 10}>
              {n}
            </text>
            <text x="562" y={369 - n * 10}>
              {n}
            </text>
          </g>
        ))}
        <path
          d={`M300 380L${left(current) * 6} ${top(current) * 4.5}`}
          stroke="#fff"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <circle cx="300" cy="380" r="5" fill="white" />
      </svg>
      {passes.map((play, i) => {
        const marker = <span className={`pass-mark ${play.result}`} />;
        const style = { left: left(play) + "%", top: top(play) + "%" };
        return onSelect ? (
          <button
            key={i}
            type="button"
            className="pass-target"
            style={style}
            aria-pressed={i === selected}
            aria-label={`${playLabel(play)}, ${play.zone}, ${outcome(play)}`}
            tabIndex={i === selected ? 0 : -1}
            onClick={(event) => choose(event, i)}
            onKeyDown={(event) => {
              if (
                !["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp"].includes(
                  event.key,
                )
              )
                return;
              event.preventDefault();
              const dir =
                event.key === "ArrowRight" || event.key === "ArrowDown"
                  ? 1
                  : -1;
              const next = (i + dir + passes.length) % passes.length;
              onSelect(next);
              const markers =
                event.currentTarget.parentElement?.querySelectorAll("button");
              markers?.[next].focus();
            }}
          >
            {marker}
          </button>
        ) : (
          <span
            key={i}
            className="pass-target"
            style={style}
            data-selected={i === selected}
          >
            {marker}
          </span>
        );
      })}
    </div>
  );
}

export function PassingChart() {
  const [index, setIndex] = useState(longest);
  const play = passes[index];
  const afterCatch = play.yards - play.depth;
  const step = (n: number) =>
    setIndex((index + n + passes.length) % passes.length);
  const completed = passes.filter((p) => p.result === "complete").length;
  const yards = passes.reduce((sum, p) => sum + p.yards, 0);
  return (
    <section className="demo-grid" aria-labelledby="passing-title">
      <div className="demo-info">
        <p className="eyebrow">Interactive demo · Fictional game</p>
        <h2 id="passing-title">Port Haven vs. Copper Bay</h2>
        <p>
          Port Haven completed {completed} of {passes.length} passes for {yards}{" "}
          yards. Select a throw on the field or use the arrows to step through
          the game.
        </p>
        <div className="play-selector">
          <button onClick={() => step(-1)} aria-label="Previous pass">
            <ChevronLeft />
          </button>
          <select
            aria-label="Select a pass"
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
          >
            {passes.map((p, i) => (
              <option key={i} value={i}>
                {playLabel(p)}
              </option>
            ))}
          </select>
          <button onClick={() => step(1)} aria-label="Next pass">
            <ChevronRight />
          </button>
        </div>
        <div className="play-details" aria-live="polite" aria-atomic="true">
          <h3>{outcome(play)}</h3>
          <p>
            {play.route} route{" "}
            {play.zone === "middle" ? "over the middle" : "to the " + play.zone}
            . The target was {Math.abs(play.depth)}{" "}
            {Math.abs(play.depth) === 1 ? "yard" : "yards"}{" "}
            {play.depth < 0 ? "behind the line of scrimmage" : "downfield"}.
            {play.result === "complete" &&
              (afterCatch
                ? ` The receiver gained ${afterCatch} ${afterCatch === 1 ? "yard" : "yards"} after the catch.`
                : " No gain after the catch.")}
          </p>
        </div>
      </div>
      <figure>
        <PassingField selected={index} onSelect={setIndex} />
        <figcaption className="pass-key">
          <span>
            <i className="pass-mark complete" />
            Complete
          </span>
          <span>
            <i className="pass-mark incomplete" />
            Incomplete
          </span>
          <span>
            <i className="pass-mark intercepted" />
            Intercepted
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
