"use client";

import { useEffect, useRef, useState } from "react";
import ResolveLayers from "./ResolveLayers";
import "./reel.css";

const duration = 18;
const shots = [
  [0, "Sunrise"], [3, "Passage"], [6, "Details"], [7.5, "Ruins"],
  [9, "Rooftops"], [12, "Flight"], [15, "Horizon"],
] as const;

const paths = {
  play: "M6 3 21 12 6 21Z",
  pause: "M6 4h4v16H6zm8 0h4v16h-4z",
  expand: "M3 3h7v2H5v5H3zm18 0v7h-2V5h-5V3zM3 21v-7h2v5h5v2zm18 0h-7v-2h5v-5h2z",
  sound: "M2 9h4l6-5v16l-6-5H2zm13-2q5 5 0 10l-1-2q3-3 0-6zm3-3q8 8 0 16l-1.5-1.5q6.5-6.5 0-13z",
  mute: "M2 9h4l6-5v16l-6-5H2zm13-1 3 3 3-3 1 1-3 3 3 3-1 1-3-3-3 3-1-1 3-3-3-3z",
};

function Icon({ name }: { name: keyof typeof paths }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function timecode(time: number) {
  return [0, 0, Math.floor(time), Math.floor(time * 24) % 24]
    .map(n => String(n).padStart(2, "0")).join(":");
}

function seek(video: HTMLVideoElement | null, time: number) {
  if (video) video.currentTime = Math.max(0, Math.min(time, duration));
}

function Timeline({ video }: { video: React.RefObject<HTMLVideoElement | null> }) {
  const slider = useRef<HTMLInputElement>(null);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const input = slider.current!;
    const player = video.current!;
    let frame = 0;
    function sync() {
      cancelAnimationFrame(frame);
      setTime(player.currentTime);
      // Follow the subject across cuts when the landscape master is cropped to 9:16.
      const framing = player.currentTime < 3 ? "35%" : "50%";
      if (player.style.getPropertyValue("--focus-x") !== framing) {
        player.style.setProperty("--focus-x", framing);
      }
      if (!player.paused) frame = requestAnimationFrame(sync);
    }
    function scroll(event: WheelEvent) {
      if (event.ctrlKey) return;
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      if (!horizontal && !event.shiftKey && document.activeElement !== input) return;
      const delta = horizontal ? event.deltaX : event.deltaY;
      if ((player.currentTime <= 0 && delta < 0) || (player.currentTime >= duration && delta > 0)) return;
      event.preventDefault();
      seek(player, player.currentTime + delta * (event.deltaMode ? .3 : .012));
    }
    input.addEventListener("wheel", scroll, { passive: false });
    const events = ["playing", "pause", "seeking", "timeupdate"];
    events.forEach(event => player.addEventListener(event, sync));
    return () => {
      cancelAnimationFrame(frame);
      input.removeEventListener("wheel", scroll);
      events.forEach(event => player.removeEventListener(event, sync));
    };
  }, [video]);

  return (
    <>
      <div className="timeline" aria-hidden="true">{timecode(time)}</div>
      <div className="viewer-time" aria-hidden="true">{timecode(time)}</div>
      <div className="lanes">
        <div className="needle" style={{ left: time / duration * 100 + "%" }} />
        <input ref={slider} type="range" min="0" max={duration} step="0.05" value={time}
          aria-label="Seek showreel" aria-valuetext={time.toFixed(1) + " of 18 seconds"}
          onChange={event => {
            const value = event.target.valueAsNumber;
            setTime(value);
            seek(video.current, value);
          }} />
      </div>
    </>
  );
}

function useLid() {
  const stage = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = stage.current!;
    let frame = 0;
    function render() {
      frame = 0;
      const { top, width } = element.getBoundingClientRect();
      const travel = Math.min(width * .26, top + window.scrollY - 90);
      const folded = 1 - Math.min(1, window.scrollY / Math.max(1, travel));
      const angle = folded * 63;
      // Compensate for the projected lid height so it stays below the headline.
      const radians = angle * Math.PI / 180;
      const perspective = window.innerWidth <= 740 ? 420 : 265;
      const height = element.querySelector<HTMLElement>(".display")!.offsetHeight / width * 100;
      const projected = Math.cos(radians) / (1 - height * Math.sin(radians) / perspective);
      element.style.setProperty("--tilt", -angle + "deg");
      element.style.setProperty("--lift", Math.min(0, height * (projected - 1)) + "cqw");
      element.style.setProperty("--glare", String(folded * .18));
      element.toggleAttribute("data-folded", folded > .05);
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    render();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);
  return stage;
}

export default function Reel({ video }: { video: React.RefObject<HTMLVideoElement | null> }) {
  const stage = useLid();
  const [wide, setWide] = useState(false);
  const [active, setActive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  function toggle() {
    const player = video.current!;
    if (!player.paused) {
      player.pause();
      return;
    }
    if (stage.current?.hasAttribute("data-folded")) {
      stage.current.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
    player.play().catch(() => { player.controls = true; });
  }

  function jump(direction: number) {
    const time = video.current!.currentTime;
    const starts = shots.map(([start]) => start);
    seek(video.current, direction > 0 ? starts.find(t => t > time + .05) ?? duration
      : starts.reverse().find(t => t < time - .3) ?? 0);
  }

  function expand() {
    setActive(true);
    const player = video.current! as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (player.requestFullscreen) void player.requestFullscreen();
    else player.webkitEnterFullscreen?.();
  }

  return (
    <section ref={stage} id="reel" aria-label="Interactive DaVinci Resolve showreel on a MacBook Pro with M5 Pro">
      <div className="machine">
        <div className="laptop">
          <div className="display">
            <div className={wide ? "workspace wide" : "workspace"} data-active={active}>
              <div className="erase-playhead" aria-hidden="true" />
              <ResolveLayers wide={wide} />
              <div className="media-inserts">
                {[0, 5].map(index => (
                  <button key={index} aria-label={"Preview " + shots[index][1]} onClick={() => {
                    setActive(true);
                    seek(video.current, shots[index][0]);
                  }}>
                    <span style={{backgroundPositionY: (index / 6) * 100 + "%"}} />
                    {shots[index][1]}.mov
                  </button>
                ))}
              </div>
              <div className="viewer">
                <video ref={video} playsInline preload="metadata" poster="/reel.jpg" src="/showreel.mp4"
                  aria-label="Ace Edits showreel, Cappadocia at sunrise, music only"
                  onPlay={() => { setActive(true); setPlaying(true); }}
                  onSeeking={() => setActive(true)}
                  onPause={() => setPlaying(false)}
                  onVolumeChange={e => setMuted(e.currentTarget.muted)}
                  onEnded={() => { setPlaying(false); setActive(false); }} />
                <button onClick={toggle} aria-label={playing ? "Pause showreel" : "Play showreel"} />
              </div>
              <div className="transport">
                <button aria-label="Previous shot" onClick={() => jump(-1)} />
                <button aria-label="Stop" onClick={() => {
                  video.current?.pause();
                  seek(video.current, 0);
                }} />
                <button aria-label={playing ? "Pause" : "Play"} onClick={toggle} />
                <button aria-label="Next shot" onClick={() => jump(1)} />
              </div>
              <button className="native-volume" aria-label={muted ? "Enable audio" : "Silence audio"}
                onClick={() => video.current!.muted = !muted} />
              <button className="native-expand" aria-label="Expand viewer" onClick={expand} />
              <button className="switch-format" aria-label={wide ? "Open Timeline 1" : "Open Timeline 2"}
                onClick={() => setWide(!wide)} />
              {wide && <button className="timeline-tab" aria-label="Switch to portrait timeline" onClick={() => setWide(false)} />}
              <button className="source-clip" aria-label="Play source clip" onClick={toggle} />
              <Timeline video={video} />
            </div>
          </div>
          <div className="base" />
        </div>
        <a className="open-lid" href="#reel">Scroll to open <span aria-hidden="true">↓</span></a>
        <div className="reel-controls">
          <button onClick={toggle} aria-label={playing ? "Pause reel" : "Play reel"}>
            <Icon name={playing ? "pause" : "play"} />
          </button>
          <div className="sequences" role="group" aria-label="Reel orientation">
            <button aria-label="Landscape" title="Landscape" aria-pressed={wide} onClick={() => setWide(true)}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <rect x="2.5" y="3.5" width="19" height="13.5" rx="2.5" fill="currentColor" fillOpacity=".16" />
                <path d="M12 17v4m-4 0h8" />
              </svg>
            </button>
            <button aria-label="Portrait" title="Portrait" aria-pressed={!wide} onClick={() => setWide(false)}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <rect x="6" y="2.5" width="12" height="19" rx="2.5" fill="currentColor" fillOpacity=".16" />
                <path d="M11 18.5h2" />
              </svg>
            </button>
          </div>
          <button aria-label={muted ? "Unmute" : "Mute"} onClick={() => video.current!.muted = !muted}>
            <Icon name={muted ? "mute" : "sound"} />
          </button>
          <button aria-label="Full screen" onClick={expand}><Icon name="expand" /></button>
        </div>
        <p className="hint">Drag along the timeline to jump to any part of the showreel.</p>
      </div>
    </section>
  );
}
