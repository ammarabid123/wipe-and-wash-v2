import { useEffect, useRef } from "react";
import { site } from "../../content.js";
import { initPanelWasher } from "../../lib/panelWasher.js";
import "./WashDemo.css";

/*
  "Try it yourself" section: the interactive wash-a-panel demo.
  It sits right after the video hero and the stats strip (see App.jsx).
  - The heading and text are plain HTML so search engines can read them (the page's only H1 stays in Hero.jsx).
  - The canvas demo is started in useEffect by panelWasher.js and cleaned up on unmount.
  - The WhatsApp number comes from site.whatsappNumber in content.js.
*/
const STEP_LABELS = ["Pressure wash", "Solar shampoo", "Gentle brush scrubbing", "Final pressure wash"];
const WA_TEXT = "Hi Wipe & Wash, I want to book a solar panel cleaning.";

export default function WashDemo() {
  const rootRef = useRef(null);
  useEffect(() => initPanelWasher(rootRef.current), []);
  const wa = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(WA_TEXT)}`;

  return (
    <section className="hw" id="try-it" ref={rootRef} aria-labelledby="hw-title">
      <div className="wrap hw-grid">
        <div className="hw-copy">
          <span className="eyebrow">Try it yourself</span>
          <h2 className="hw-title" id="hw-title">Dusty panels make less power. Wash one and see.</h2>
          <p>
            Use the pressure washer, shampoo and brush on this panel, the same way our crew does on
            your roof. Professional solar panel cleaning for homes, offices and factories across Karachi.
          </p>
          <div className="hw-ctas">
            <a className="btn yellow" href={wa} target="_blank" rel="noopener noreferrer">Book on WhatsApp</a>
            <a className="btn outline" href="#clean-quote">Get a quote</a>
          </div>
        </div>

        <div className="hw-demo">
          <div className="hw-stage" data-hw="stage">
            <canvas data-hw="base" aria-hidden="true" />
            <canvas data-hw="dust" aria-hidden="true" />
            <canvas data-hw="grime" aria-hidden="true" />
            <canvas data-hw="foam" aria-hidden="true" />
            <div className="hw-glare" />
            <canvas
              className="hw-fx"
              data-hw="fx"
              aria-label="Solar panels covered in dust and bird droppings. Drag to clean them."
            />
            <p className="hw-hint" data-hw="hint">Drag to spray, or tap a step below</p>
            <div className="hw-hud" data-hw="hud"><i /><span>Very dirty</span></div>
          </div>

                    <div className="hw-ctl">
            <p className="hw-sub">Pick a tool, then drag across the panels</p>
            <div className="hw-picker" role="group" aria-label="Manual cleaning tools">
              <button type="button" className="hw-pick" data-hw-pick="water" aria-pressed="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 4h6v6h-6z"/><path d="M4 14h6v6H4z"/><path d="M14 10l-4 4"/>
                </svg>
                <span>Pressure washer</span>
              </button>
              <button type="button" className="hw-pick" data-hw-pick="shampoo" aria-pressed="false">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 3h6v4H9z"/><path d="M7 7h10v14H7z"/>
                </svg>
                <span>Shampoo</span>
              </button>
              <button type="button" className="hw-pick" data-hw-pick="brush" aria-pressed="false">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 3l3 3-9 9-3-3 9-9z"/><path d="M9 12l-5 5v4h4l5-5"/>
                </svg>
                <span>Brush</span>
              </button>
            </div>
            <p className="hw-sub">Or tap a step to watch it done automatically</p>

            <div className="hw-tools" role="group" aria-label="The four cleaning steps">
              {STEP_LABELS.map((label, i) => (
                <button key={label} type="button" className="hw-tool" data-hw-step={i} aria-pressed="false">
                  <b>{i + 1}</b>
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <div className="hw-mrow">
              <span>Clean</span>
              <div className="hw-meter" data-hw="meter"><i /></div>
              <span data-hw="pct">0%</span>
            </div>
            <p className="hw-msg" data-hw="msg" aria-live="polite">Drag across the panel to start washing.</p>
            <div className="hw-row">
              <button type="button" className="hw-btn" data-hw="demo">Play all 4 steps</button>
              <button type="button" className="hw-btn" data-hw="reset">Make it dirty again</button>
              <a className="hw-btn hw-btn-y" data-hw="cta" hidden href={wa} target="_blank" rel="noopener noreferrer">
                Book a cleaning like this
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}