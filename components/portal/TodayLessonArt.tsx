// "Pixel, your learning companion": the robot scene on the "Today's learning" card.
// The drawing is the design team's SVG, unchanged; its pieces are only grouped so they can move:
// Pixel bobs and waves, the eyes blink, the laptop tick pulses, the arrow key gets pressed
// and the sparkles twinkle. Everything stays still for users who prefer reduced motion.

const INK = "#342453";

export const TodayLessonArt = () => (
  <svg viewBox="0 0 401 262" fill="none" className="h-auto w-full" role="img" aria-label="Pixel, your learning companion">
    <style>{`
      .pixel-bob { animation: pixel-bob 3.2s ease-in-out infinite; }
      .pixel-wave { transform-box: view-box; transform-origin: 138px 114px; animation: pixel-wave 1.6s ease-in-out infinite; }
      .pixel-blink { transform-box: fill-box; transform-origin: center; animation: pixel-blink 4.5s infinite; }
      .pixel-check { transform-box: fill-box; transform-origin: center; animation: pixel-check 2.8s ease-in-out infinite; }
      .pixel-press { animation: pixel-press 3s ease-in-out infinite; }
      .pixel-twinkle { transform-box: fill-box; transform-origin: center; animation: pixel-twinkle 2.4s ease-in-out infinite; }
      .pixel-twinkle-2 { animation-delay: -0.8s; }
      .pixel-twinkle-3 { animation-delay: -1.6s; }

      @keyframes pixel-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
      @keyframes pixel-wave { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-14deg); } }
      @keyframes pixel-blink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
      @keyframes pixel-check { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.15); } }
      @keyframes pixel-press { 0%, 70%, 100% { transform: translateY(0); } 80% { transform: translateY(3px); } }
      @keyframes pixel-twinkle { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(0.6); opacity: 0.55; } }

      @media (prefers-reduced-motion: reduce) {
        .pixel-bob, .pixel-wave, .pixel-blink, .pixel-check, .pixel-press, .pixel-twinkle { animation: none; }
      }
    `}</style>

    {/* Keyboard and its shadow */}
    <path opacity="0.3" d="M86.2403 200.2L254.1 169.4C259.234 168.373 263.854 169.4 267.96 172.48L304.15 196.35C308.257 200.457 306.717 203.537 299.53 205.59L130.9 235.62C125.767 236.647 120.89 235.62 116.27 232.54L85.4703 210.98C79.8236 206.36 80.0803 202.767 86.2403 200.2Z" fill="#B7A2ED" />
    <path d="M80.85 187.88L256.41 158.62L300.3 187.11V195.58C300.3 198.66 297.733 200.713 292.6 201.74L127.82 230.23C124.227 230.743 120.377 229.717 116.27 227.15L82.39 204.05C79.8233 202.51 78.7966 200.2 79.31 197.12L80.85 187.88Z" fill="#87C9AC" strokeWidth="2.31" strokeLinejoin="round" stroke={INK} />
    <path d="M85.47 182.49L251.02 154C254.613 153.487 258.207 154.513 261.8 157.08L297.99 181.72C303.637 185.827 302.867 188.907 295.68 190.96L129.36 220.22C125.253 221.247 121.403 220.477 117.81 217.91L82.39 194.04C77.2566 189.933 78.2833 186.083 85.47 182.49Z" fill="#BFE8CF" strokeWidth="2.31" strokeLinejoin="round" stroke={INK} />
    <path d="M93.9399 186.34L113.96 182.49L123.2 189.42L103.18 193.27L93.9399 186.34ZM123.2 180.95L143.22 177.1L152.46 184.03L132.44 187.88L123.2 180.95ZM152.46 175.56L172.48 171.71L181.72 178.64L161.7 182.49L152.46 175.56ZM181.72 170.17L201.74 166.32L210.98 173.25L190.96 177.1L181.72 170.17ZM210.98 164.78L231 160.93L240.24 167.86L220.22 171.71L210.98 164.78ZM240.24 159.39L254.1 157.08L263.34 164.01L249.48 166.32L240.24 159.39Z" fill="#E2F5E8" strokeWidth="1.54" strokeLinejoin="round" stroke={INK} />
    <path d="M108.57 197.12L128.59 193.27L137.83 200.2L117.81 204.05L108.57 197.12ZM137.83 191.73L157.85 187.88L167.09 194.81L147.07 198.66L137.83 191.73ZM167.09 186.34L187.11 182.49L196.35 189.42L176.33 193.27L167.09 186.34ZM196.35 180.95L216.37 177.1L225.61 184.03L205.59 187.88L196.35 180.95ZM225.61 175.56L245.63 171.71L254.87 178.64L234.85 182.49L225.61 175.56ZM254.87 170.17L268.73 167.86L277.97 174.79L264.11 177.1L254.87 170.17Z" fill="#E2F5E8" strokeWidth="1.54" strokeLinejoin="round" stroke={INK} />
    <path d="M123.2 207.9L143.22 204.05L152.46 210.98L132.44 214.83L123.2 207.9ZM152.46 202.51L233.31 188.65L242.55 195.58L161.7 209.44L152.46 202.51ZM242.55 187.11L262.57 183.26L271.81 190.19L251.79 194.04L242.55 187.11ZM271.81 181.72L283.36 179.41L292.6 186.34L281.05 188.65L271.81 181.72Z" fill="#E2F5E8" strokeWidth="1.54" strokeLinejoin="round" stroke={INK} />

    {/* Pixel's feet stay planted on the keyboard */}
    <path d="M149.38 156.31L145.53 170.17C141.937 170.683 139.883 172.993 139.37 177.1C139.37 180.693 142.193 182.49 147.84 182.49L161.7 180.18C165.807 179.153 167.347 176.587 166.32 172.48L167.86 158.62L149.38 156.31Z" fill="#B7A2ED" strokeWidth="2.31" stroke={INK} />
    <path d="M194.04 153.23L194.81 167.86C192.243 171.453 192.5 174.277 195.58 176.33C198.66 178.897 204.307 178.64 212.52 175.56L218.68 173.25C221.76 171.71 222.273 169.4 220.22 166.32C218.68 164.267 215.6 163.753 210.98 164.78V152.46L194.04 153.23Z" fill="#B7A2ED" strokeWidth="2.31" stroke={INK} />

    {/* Pixel (bobs gently) */}
    <g className="pixel-bob">
      {/* Waving hand */}
      <g className="pixel-wave">
        <path d="M139.37 120.89C129.104 122.43 120.634 119.093 113.96 110.88C108.314 104.207 104.977 96.7633 103.95 88.55L97.7902 80.85C95.2236 77.2566 95.2236 74.4333 97.7902 72.38C100.357 70.84 103.18 72.1233 106.26 76.23L107.03 66.99C107.544 62.8833 109.34 61.3433 112.42 62.37C114.987 63.3966 116.014 66.99 115.5 73.15L118.58 69.3C121.147 66.7333 123.457 66.4766 125.51 68.53C127.564 70.5833 126.537 74.4333 122.43 80.08L120.12 87.01C121.147 96.7633 126.537 102.153 136.29 103.18L139.37 120.89Z" fill="#B7A2ED" strokeWidth="2.31" strokeLinecap="round" strokeLinejoin="round" stroke={INK} />
        <path d="M105.49 80.85C109.597 79.31 112.934 80.3366 115.5 83.93" strokeWidth="1.925" strokeLinecap="round" stroke={INK} />
      </g>
      {/* Arm holding the pencil */}
      <path d="M214.06 121.66C223.3 127.82 231.513 127.05 238.7 119.35L246.4 129.36C237.16 141.68 226.123 144.76 213.29 138.6L214.06 121.66Z" fill="#B7A2ED" strokeWidth="2.31" strokeLinejoin="round" stroke={INK} />
      {/* Antenna */}
      <path d="M175.56 74.69L172.48 60.83" strokeWidth="2.31" strokeLinecap="round" stroke={INK} />
      <path d="M171.71 62.37C175.962 62.37 179.41 59.2673 179.41 55.44C179.41 51.6127 175.962 48.51 171.71 48.51C167.457 48.51 164.01 51.6127 164.01 55.44C164.01 59.2673 167.457 62.37 171.71 62.37Z" fill="#F8BB99" strokeWidth="2.31" stroke={INK} />
      {/* Body */}
      <path d="M171.71 70.0699C195.323 67.5033 211.237 76.2299 219.45 96.2499C224.583 109.083 225.61 123.457 222.53 139.37C219.963 154.77 210.467 164.523 194.04 168.63C177.1 173.25 161.187 171.453 146.3 163.24C135.52 157.08 129.617 146.813 128.59 132.44C127.05 116.013 129.617 101.383 136.29 88.5499C142.963 77.7699 154.77 71.6099 171.71 70.0699Z" fill="#B7A2ED" strokeWidth="2.31" stroke={INK} />
      <path d="M214.83 94.71C220.99 117.297 218.936 135.007 208.67 147.84C198.403 161.187 181.976 166.063 159.39 162.47C154.77 161.957 150.406 160.93 146.3 159.39C157.08 169.143 171.453 172.48 189.42 169.4C207.9 166.833 218.936 157.337 222.53 140.91C226.636 122.943 224.07 107.543 214.83 94.71Z" fill="#9D83D1" />
      {/* Face */}
      <path d="M160.93 87.01C175.303 83.4167 188.393 84.1867 200.2 89.32C208.413 93.4267 212.263 100.87 211.75 111.65C212.263 122.43 208.413 130.13 200.2 134.75C189.933 139.883 177.357 140.91 162.47 137.83C149.637 135.777 142.707 129.36 141.68 118.58C140.14 109.34 141.937 101.383 147.07 94.71C150.663 91.1167 155.283 88.55 160.93 87.01Z" fill="#FFF8EA" strokeWidth="2.31" stroke={INK} />
      <path className="pixel-blink" d="M160.16 114.73C162.286 114.73 164.01 112.317 164.01 109.34C164.01 106.363 162.286 103.95 160.16 103.95C158.034 103.95 156.31 106.363 156.31 109.34C156.31 112.317 158.034 114.73 160.16 114.73Z" fill={INK} />
      <path className="pixel-blink" d="M192.5 112.42C194.626 112.42 196.35 110.007 196.35 107.03C196.35 104.053 194.626 101.64 192.5 101.64C190.374 101.64 188.65 104.053 188.65 107.03C188.65 110.007 190.374 112.42 192.5 112.42Z" fill={INK} />
      <path d="M169.4 119.35C174.533 124.997 179.923 124.483 185.57 117.81" strokeWidth="2.31" strokeLinecap="round" stroke={INK} />
      <path d="M153.23 122.815C155.781 122.815 157.85 121.608 157.85 120.12C157.85 118.632 155.781 117.425 153.23 117.425C150.678 117.425 148.61 118.632 148.61 120.12C148.61 121.608 150.678 122.815 153.23 122.815Z" fill="#F8BB99" />
      <path d="M199.43 119.735C201.982 119.735 204.05 118.528 204.05 117.04C204.05 115.552 201.982 114.345 199.43 114.345C196.879 114.345 194.81 115.552 194.81 117.04C194.81 118.528 196.879 119.735 199.43 119.735Z" fill="#F8BB99" />
      {/* Chest button */}
      <path d="M174.02 149.38C177.613 146.813 180.95 146.813 184.03 149.38L184.8 155.54C181.72 158.107 178.383 158.363 174.79 156.31L174.02 149.38Z" fill="#F5D67C" strokeWidth="1.54" stroke={INK} />
      {/* Pencil and the hand holding it */}
      <path d="M238.7 137.83L246.4 98.56C246.914 96.5067 248.197 95.7367 250.25 96.25L254.1 97.02C256.154 97.5334 256.924 98.8167 256.41 100.87L248.71 140.14L241.78 149.38L238.7 137.83Z" fill="#EE8D80" strokeWidth="1.925" strokeLinejoin="round" stroke={INK} />
      <path d="M238.7 137.83L248.71 140.14L241.78 149.38L238.7 137.83Z" fill="#F8BB99" strokeWidth="1.54" strokeLinejoin="round" stroke={INK} />
      <path d="M241.01 143.99L244.86 145.53L241.78 149.38L241.01 143.99Z" fill={INK} />
      <path d="M245.63 103.95L254.87 106.26" strokeWidth="1.54" stroke={INK} />
      <path d="M250.25 110.11L245.63 132.44" strokeWidth="1.925" strokeLinecap="round" stroke="#F8BB99" />
      <path d="M237.16 120.12C240.753 116.527 244.347 115.757 247.94 117.81C251.533 119.863 252.303 122.43 250.25 125.51C249.223 127.563 247.17 128.59 244.09 128.59L241.01 131.67" fill="#B7A2ED" strokeWidth="2.31" strokeLinecap="round" stroke={INK} />
    </g>

    {/* Laptop with a pulsing tick */}
    <path opacity="0.3" d="M266.42 130.13L303.38 122.43L324.17 133.21L285.67 143.99L266.42 130.13Z" fill="#B7A2ED" />
    <path d="M267.96 120.89L259.49 86.24C258.977 83.6734 260.26 82.1334 263.34 81.62L297.99 74.69C301.07 74.1767 302.867 75.46 303.38 78.54L311.08 111.65L267.96 120.89Z" fill="#B7A2ED" strokeWidth="2.31" strokeLinejoin="round" stroke={INK} />
    <path d="M266.42 87.7799L297.99 81.6199L304.15 107.03L272.58 113.96L266.42 87.7799Z" fill="#FFF8EA" strokeWidth="1.54" strokeLinejoin="round" stroke={INK} />
    <g className="pixel-check">
      <path d="M277.97 105.49L279.51 96.25L287.21 93.17L294.91 97.02L293.37 106.26L285.67 109.34L277.97 105.49Z" fill="#BFE8CF" />
      <path d="M281.82 100.87L285.67 103.18L291.83 96.2499" strokeWidth="1.54" strokeLinecap="round" strokeLinejoin="round" stroke={INK} />
    </g>
    <path d="M267.96 120.89L311.08 111.65L324.17 121.66C325.71 123.2 325.197 124.483 322.63 125.51L282.59 135.52C280.537 136.033 278.74 135.52 277.2 133.98L267.96 120.89Z" fill="#B7A2ED" strokeWidth="2.31" strokeLinejoin="round" stroke={INK} />
    <path d="M274.12 122.43L308.77 115.5L314.16 120.12L280.28 127.82L274.12 122.43Z" fill="#9D83D1" strokeWidth="1.54" strokeLinejoin="round" stroke={INK} />
    <path d="M291.83 130.13L300.3 127.82" strokeWidth="1.54" strokeLinecap="round" stroke={INK} />

    {/* Arrow key that gets pressed */}
    <path opacity="0.3" d="M312.62 172.48L341.11 164.78C346.243 163.753 349.58 165.55 351.12 170.17L354.97 190.19C355.997 194.81 353.943 197.89 348.81 199.43L323.4 205.59C319.293 206.617 316.47 204.82 314.93 200.2L310.31 180.95C309.283 176.843 310.053 174.02 312.62 172.48Z" fill="#B7A2ED" />
    <g className="pixel-press">
      <path d="M306.46 166.32L340.34 158.62L348.04 185.57C349.067 189.677 347.27 192.5 342.65 194.04L320.32 199.43C316.727 200.457 314.16 198.66 312.62 194.04L306.46 166.32Z" fill="#E9A184" strokeWidth="2.31" strokeLinejoin="round" stroke={INK} />
      <path d="M310.31 157.85L333.41 152.46C337.517 151.433 340.083 152.973 341.11 157.08L346.5 177.87C347.527 181.977 345.987 184.543 341.88 185.57L318.78 190.96C315.187 191.987 312.877 190.447 311.85 186.34L306.46 166.32C305.433 162.213 306.717 159.39 310.31 157.85Z" fill="#F8BB99" strokeWidth="2.31" stroke={INK} />
      <path d="M318.01 177.87L334.18 166.32M333.41 174.79L334.18 166.32L325.71 164.78" strokeWidth="3.08" strokeLinecap="round" strokeLinejoin="round" stroke={INK} />
    </g>

    {/* Sparkles */}
    <path className="pixel-twinkle" d="M76.2302 107.03C77.7702 113.703 81.1069 117.81 86.2402 119.35C80.5935 121.403 77.0002 125.767 75.4602 132.44C73.9202 125.767 70.5835 121.66 65.4502 120.12C71.0969 118.067 74.6902 113.703 76.2302 107.03Z" fill="#F5D67C" />
    <path className="pixel-twinkle pixel-twinkle-2" d="M245.63 37.73C247.683 45.9433 251.79 50.82 257.95 52.36C251.277 54.4133 247.17 59.29 245.63 66.99C243.577 59.29 239.47 54.67 233.31 53.13C239.47 51.0767 243.577 45.9433 245.63 37.73Z" fill="#F5D67C" />
    <path className="pixel-twinkle pixel-twinkle-3" d="M336.49 68.53C338.03 74.1767 341.11 77.5133 345.73 78.54C341.11 80.08 338.287 83.93 337.26 90.09C335.207 84.4433 332.127 80.85 328.02 79.31C332.127 77.77 334.95 74.1767 336.49 68.53Z" fill="#F5D67C" />
  </svg>
);
