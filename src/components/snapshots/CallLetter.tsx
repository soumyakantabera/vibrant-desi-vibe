import { SnapTotals, TiltStage, courseTotal } from "@/components/snapshots/TiltStage";
import { CLASS_KIND, GDPI, GDPI_WEEKS, type ClassKind } from "@/lib/gdpi";

/** GDPI hero: an interview call letter with 13 classes to punch before the date. */
export function CallLetter() {
  return (
    <TiltStage
      back="sun"
      card="letter"
      total={courseTotal("gdpi-preparation")}
      totalInside
      label="Course at a glance, as an interview call letter"
    >
      <div className="letter-top">
        <p>
          <span>Interview call letter</span>
          <b>Rehearse the panel before the panel</b>
        </p>
        <svg viewBox="0 0 90 90" className="letter-stamp" aria-hidden="true">
          <circle cx="45" cy="45" r="41" />
          <circle cx="45" cy="45" r="33" />
          <text x="45" y="42">
            4 WEEKS
          </text>
          <text x="45" y="57">
            BEFORE
          </text>
        </svg>
      </div>
      <dl className="letter-facts">
        <div>
          <dt>Candidate</dt>
          <dd>You</dd>
        </div>
        <div>
          <dt>Fee, once</dt>
          <dd>{GDPI.feeText}</dd>
        </div>
        <div>
          <dt>Classes</dt>
          <dd>{GDPI.classes} live</dd>
        </div>
        <div>
          <dt>Batch</dt>
          <dd>
            {GDPI.batchMin}–{GDPI.batchMax}
          </dd>
        </div>
      </dl>
      <div className="letter-stub">
        <ol>
          {GDPI_WEEKS.map((w, i) => (
            <li key={i}>
              <span>Week {i + 1}</span>
              {w.classes.map((c) => (
                <i key={c.n} className={`k-${c.kind}`}>
                  {CLASS_KIND[c.kind].short}
                </i>
              ))}
            </li>
          ))}
        </ol>
        <ul>
          {(["private", "gd", "pi"] as ClassKind[]).map((k) => (
            <li key={k}>
              <b>{CLASS_KIND[k].short}</b> {CLASS_KIND[k].label}
            </li>
          ))}
        </ul>
      </div>
      <SnapTotals total={courseTotal("gdpi-preparation")} />
      <p className="letter-foot">No admission fee · No registration fee · One payment</p>
    </TiltStage>
  );
}
