"use client";

import { useEffect, useRef, useState } from "react";
import { ring } from "@/lib/bell";
import { clothSignal, setClothPaused } from "../cloth/signal";
import { Woven } from "./Elements";

const lengths = [5, 10, 20];
/** Seconds between the three strokes that end a sitting. */
const STROKES = [0, 5, 10];

type Session = {
  endsAt: number;
  timer: number;
  audio: AudioContext | null;
  /** The closing bell, already set in the audio clock so a sleeping tab can’t delay it. */
  closing: GainNode | null;
  bellAt: number;
  lock: WakeLockSentinel | null;
  clothWasPaused: boolean;
};

export default function Sitting() {
  const [minutes, setMinutes] = useState(20);
  const [left, setLeft] = useState(0);
  const [done, setDone] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const session = useRef<Session | null>(null);

  const close = () => {
    const now = session.current;
    if (!now) return;
    session.current = null;
    clearInterval(now.timer);
    now.audio?.close().catch(() => {});
    now.lock?.release().catch(() => {});
    setClothPaused(now.clothWasPaused);
  };
  useEffect(() => close, []);

  async function keepAwake() {
    try {
      const lock = await navigator.wakeLock.request("screen");
      if (session.current) session.current.lock = lock;
      else await lock.release();
    } catch {
      // Not supported, or the battery is low. The sitting carries on.
    }
  }
  useEffect(() => {
    const back = () => {
      if (!document.hidden && session.current?.timer) keepAwake();
    };
    document.addEventListener("visibilitychange", back);
    return () => document.removeEventListener("visibilitychange", back);
  }, []);

  function finish(now: Session) {
    clearInterval(now.timer);
    now.timer = 0;
    now.lock?.release().catch(() => {});
    const { audio, closing } = now;
    // A phone that slept stops the audio clock, so the bell would come late.
    if (audio && closing && audio.currentTime < now.bellAt - 2) {
      closing.disconnect();
      audio
        .resume()
        .then(() =>
          STROKES.forEach((wait) =>
            ring(audio, audio.destination, audio.currentTime + 0.1 + wait),
          ),
        )
        .catch(() => {});
    }
    setDone(true);
  }

  function start() {
    const seconds = minutes * 60;
    const now: Session = {
      endsAt: Date.now() + seconds * 1000,
      timer: 0,
      audio: null,
      closing: null,
      bellAt: 0,
      lock: null,
      clothWasPaused: clothSignal.paused,
    };
    try {
      const audio = new AudioContext();
      now.audio = audio;
      now.closing = audio.createGain();
      now.closing.connect(audio.destination);
      now.bellAt = audio.currentTime + seconds;
      ring(audio, audio.destination, audio.currentTime + 0.2);
      for (const wait of STROKES) ring(audio, now.closing, now.bellAt + wait);
    } catch {
      // No sound on this device. The page still says when the time is up.
    }
    now.timer = window.setInterval(() => {
      const rest = Math.ceil((now.endsAt - Date.now()) / 1000);
      setLeft(Math.max(0, rest));
      if (rest <= 0) finish(now);
    }, 500);
    session.current = now;
    setLeft(seconds);
    setDone(false);
    setClothPaused(true);
    dialog.current?.showModal();
    keepAwake();
  }

  return (
    <section
      className="breathe window"
      id="sit"
      data-cloth="breath"
      aria-labelledby="sit-heading"
    >
      <div className="breathe-text">
        <h2 id="sit-heading">
          Sit down. Close your eyes. For the next 20 minutes, watch your breath,
          only at the point of the nose.
        </h2>
      </div>
      <div className="breathe-centre">
        <Woven className="breathe-word">नासाग्र</Woven>
      </div>
      <div className="breathe-foot">
        <fieldset className="choices">
          <legend className="sr-only">How long would you like to sit?</legend>
          {lengths.map((length) => (
            <label key={length}>
              <input
                type="radio"
                name="minutes"
                value={length}
                checked={length === minutes}
                onChange={() => setMinutes(length)}
              />
              <span>{length} minutes</span>
            </label>
          ))}
        </fieldset>
        <button type="button" className="button" onClick={start}>
          Start sitting
        </button>
        <p>Keep this page open with the sound on. A bell will call you back.</p>
      </div>

      <dialog
        className="sitting"
        ref={dialog}
        onClose={close}
        aria-labelledby="sitting-heading"
      >
        {done ? (
          <>
            <h2 id="sitting-heading">Welcome back.</h2>
            <p>
              You gave yourself {minutes} minutes. Sit a moment longer before
              you stand.
            </p>
            <button
              type="button"
              className="button"
              onClick={() => dialog.current?.close()}
            >
              Return to the page
            </button>
          </>
        ) : (
          <>
            <h2 id="sitting-heading">Close your eyes.</h2>
            <p>
              Feel each breath at the tip of your nose. When a thought carries
              you off, come back for the next one.
            </p>
            <p className="sitting-left" role="timer">
              {left > 60
                ? `${Math.ceil(left / 60)} minutes`
                : "The last minute"}
            </p>
            <button
              type="button"
              className="button button-quiet"
              onClick={() => dialog.current?.close()}
            >
              End early
            </button>
          </>
        )}
      </dialog>
    </section>
  );
}
