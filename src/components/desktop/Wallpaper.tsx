/* Original artwork: Himalayan ridgelines at dusk. Colours follow the theme. */
export default function Wallpaper() {
  return (
    <svg className="wallpaper" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="sky-top" />
          <stop offset="1" className="sky-low" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#sky)" />
      <circle className="sun" cx="1080" cy="330" r="74" />
      <path className="ridge-1" d="M0 520 L120 430 L210 470 L340 340 L430 420 L520 390 L660 500 L790 360 L870 410 L960 300 L1100 450 L1210 400 L1320 470 L1440 390 V900 H0Z" />
      <path className="ridge-2" d="M0 610 L150 520 L260 580 L400 480 L560 600 L690 540 L820 620 L980 500 L1130 590 L1270 530 L1440 600 V900 H0Z" />
      <path className="ridge-3" d="M0 720 L180 640 L330 700 L500 620 L700 730 L880 660 L1040 735 L1220 650 L1440 725 V900 H0Z" />
      <path className="ridge-4" d="M0 820 L240 760 L460 815 L720 770 L960 835 L1200 775 L1440 820 V900 H0Z" />
    </svg>
  );
}
