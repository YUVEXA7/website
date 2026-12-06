export function PageBackground() {
  return (
    <>
      <div className="atmosphere" aria-hidden="true">
        <span className="atmosphere__glow atmosphere__glow--top" />
        <span className="atmosphere__glow atmosphere__glow--side" />
        <span className="atmosphere__wash" />
      </div>

      <div className="wave-field" aria-hidden="true">
        <svg viewBox="0 0 1536 430" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wave-one-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f6e8d8" stopOpacity="0.8" />
              <stop offset="1" stopColor="#f0ddc8" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="wave-two-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#faf0e3" stopOpacity="0.95" />
              <stop offset="1" stopColor="#f7ecdd" stopOpacity="0.78" />
            </linearGradient>
          </defs>

          <path
            d="M0 78C145 52 230 53 342 116C456 180 545 190 663 146C793 97 873 31 1005 47C1141 64 1211 135 1317 142C1400 147 1473 115 1536 83V430H0Z"
            fill="url(#wave-one-gradient)"
          />
          <path
            d="M0 151C154 117 244 153 361 201C477 249 584 251 707 209C851 160 944 116 1075 133C1211 151 1304 201 1403 194C1462 189 1504 176 1536 162V430H0Z"
            fill="url(#wave-two-gradient)"
          />
          <path
            d="M0 242C179 206 291 253 428 287C588 327 703 303 839 270C991 233 1122 232 1248 254C1357 273 1452 280 1536 260V430H0Z"
            fill="#fbf4e8"
            opacity="0.92"
          />
          <path
            d="M0 295C196 266 386 312 580 330C792 350 956 312 1121 292C1273 274 1410 289 1536 312V430H0Z"
            fill="#fdf8ef"
            opacity="0.68"
          />
        </svg>
      </div>
    </>
  )
}
