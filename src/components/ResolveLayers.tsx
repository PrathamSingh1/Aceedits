// Coordinates are in the original Resolve captures. Reuse their track controls
// so the extra rows match the native icons, spacing and typography.
type Clip = [start: number, end: number, label: string];

const titles: Clip[] = [
  [0, 14, "Text+   Intro"], [31, 45, "Text+   Chapter 01"],
  [65, 78, "Text+   Chapter 02"], [90, 100, "End title"],
];
const inserts: Clip[] = [
  [6, 16, "Sunrise.mov"], [16, 24, "Arch.mov"], [38, 53, "Rooftops.mov"],
  [57, 63, "Sky.mov"], [72, 82, "Flight.mov"], [82, 96, "Horizon.mov"],
];
const effects: Clip[] = [
  [1, 9, "Rise.wav"], [13, 18, "Hit.wav"], [23, 36, "Wind.wav"],
  [42, 48, "Pan.wav"], [54, 62, "Air.wav"], [64, 70, "Hit.wav"],
  [77, 88, "Sweep.wav"], [94, 100, "Out.wav"],
];
const ambience: Clip[] = [
  [0, 28, "Morning ambience.wav"], [29, 51, "Room tone.wav"],
  [51, 80, "City ambience.wav"], [82, 100, "Wind bed.wav"],
];
const music: Clip[] = [[0, 48, "Showreel - Score.wav"], [48, 100, "Showreel - Score.wav"]];

export default function ResolveLayers({ wide }: { wide: boolean }) {
  const width = wide ? 1920 : 1917;
  const length = (wide ? 1910 : 1415) - 259;

  function track(id: string, y: number, color: string, clips: Clip[], height = 28) {
    const audio = id.startsWith("A");
    return (
      <g transform={`translate(0 ${y})`}>
        <rect width={259 + length} height={height} fill="#27282d" />
        <path d={`M0 0h${259 + length}`} stroke="#141519" />
        <svg width="259" height={height} viewBox={audio ? "0 930 259 27" : "0 789 259 27"} preserveAspectRatio="none">
          <image href="/resolve-landscape-shortform.png" width="1917" height="1031" />
        </svg>
        <rect x="55" y={height / 2 - 8} width="28" height="16" fill="#4c2a2b" />
        <text x="69" y={height / 2 + 4} textAnchor="middle" fontWeight="bold">{id}</text>
        {clips.map(([start, end, label]) => {
          const size = (end - start) * length / 100;
          return (
            <svg key={start} x={259 + start * length / 100} y="1" width={size} height={height - 1} overflow="hidden">
              <rect width={size - 1} height={height - 2} rx="3" fill={color} stroke="#111217" />
              {audio && <image href="/wave.png" width={size} height={height - 2} preserveAspectRatio="none" opacity=".75" />}
              <path d={`M2 1h${size - 5}`} stroke="#ffffff38" />
              {audio && <rect x="3" y={height - 17} width={label.length * 6.1 + 10} height="14" rx="2" fill="#0008" />}
              <text x="7" y={height - 6}>{label}</text>
            </svg>
          );
        })}
      </g>
    );
  }

  return (
    <svg className="resolve-layers" aria-hidden="true" viewBox={`0 0 ${width} ${wide ? 1028 : 1031}`}
      preserveAspectRatio="none" fontFamily="Arial, sans-serif" fontSize="12" fill="white">
      {track("V5", wide ? 706 : 698, "#915c91", titles)}
      {track("V4", wide ? 734 : 726, "#426a8b", inserts)}
      {wide && track("V3", 762, "#53619a", [[0, 100, "Adjustment Clip - Color"]])}
      {wide && track("V2", 790, "#236688", [[4, 22, "Push in"], [33, 52, "Zoom"], [65, 90, "Reframe"]])}
      {track("A2", wide ? 893 : 903, "#256f74", music)}
      {track("A3", wide ? 924 : 931, "#aa6426", effects)}
      {track("A4", wide ? 955 : 959, "#307458", ambience)}
      <path className="idle-cursor" d={wide ? "M268 675V988" : "M1085 675V988"} stroke="#ee4b39" strokeWidth="1.5" />
    </svg>
  );
}
