const still = "motion-reduce:transform-none";

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 198)`}>
      <circle r="16" fill="#201f21" stroke="#121317" />
      <circle r="13" fill="none" stroke="#46454a" />
      <circle r="10" fill="url(#dispatch-metal)" />
      <g className={still}>
        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1s" repeatCount="indefinite" />
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} transform={`rotate(${i * 45})`} cy="-7" r="1.6" fill="#303238" />
        ))}
        <circle r="4" fill="#77777a" stroke="#faf6ec" />
      </g>
    </g>
  );
}

export default function DispatchTruck() {
  return (
    <>
      <defs>
        <linearGradient id="dispatch-metal" x2="0" y2="1">
          <stop stopColor="#fffdf6" />
          <stop offset=".45" stopColor="#bab9b6" />
          <stop offset=".6" stopColor="#666369" />
          <stop offset="1" stopColor="#ddd8ce" />
        </linearGradient>
        <linearGradient id="dispatch-paint" x2=".15" y2="1">
          <stop stopColor="#b8464c" />
          <stop offset=".28" stopColor="#8c1e32" />
          <stop offset=".85" stopColor="#570e21" />
          <stop offset="1" stopColor="#390c17" />
        </linearGradient>
        <linearGradient id="dispatch-glass" x2=".8" y2="1">
          <stop stopColor="#a7bdc5" />
          <stop offset=".55" stopColor="#41505a" />
          <stop offset="1" stopColor="#19212a" />
        </linearGradient>
        <clipPath id="dispatch-view">
          <rect x="4" y="18" width="432" height="240" rx="98" />
        </clipPath>
      </defs>
      <g clipPath="url(#dispatch-view)">
        <rect width="440" height="260" fill="#f7e9d2" />
        <circle cx="320" cy="76" r="35" fill="#fffaf0" />
        <g className={still}>
          <animateTransform attributeName="transform" type="translate" from="0 0" to="-440 0" dur="35s" repeatCount="indefinite" />
          {[0, 440].map(x => (
            <path key={x} transform={`translate(${x})`} d="M0 106L64 64l46 27 41-16 85 43 53-24 28 8 47-29 76 33v108H0Z" fill="#ddc9ac" />
          ))}
        </g>
        <g className={still}>
          <animateTransform attributeName="transform" type="translate" from="0 0" to="-220 0" dur="5s" repeatCount="indefinite" />
          {[0, 220, 440].map(x => (
            <g key={x} transform={`translate(${x})`} fill="#9c9980">
              <path d="M0 151q55-37 110 0t110 0v52H0Z" />
              <path d="M18 162l12-57 12 57zm25 0 9-38 9 38zm132 11 14-62 14 62z" />
              <path d="M117 180V85q0-9 22-9" fill="none" stroke="#958770" strokeWidth="2" />
            </g>
          ))}
        </g>
        <path d="M0 190h440v70H0z" fill="#696461" />
        <path d="M0 191h440M0 247h440" stroke="#f6db9a" strokeWidth="2" />
        <g className={still}>
          <animateTransform attributeName="transform" type="translate" from="0 0" to="-100.53 0" dur="1s" repeatCount="indefinite" />
          <path d="M0 231h550" stroke="#fff7e6" strokeWidth="4" strokeDasharray="62 38.53" />
          <path d="M0 187h550" stroke="#625f59" strokeWidth="12" strokeDasharray="4 46.265" />
        </g>
        <path d="M0 179h440v5H0Z" fill="url(#dispatch-metal)" />
        <g className={still}>
          <animateTransform attributeName="transform" type="translate" values="-16 0;18 0;-16 0" dur="16s" calcMode="spline" keySplines=".42 0 .58 1;.42 0 .58 1" repeatCount="indefinite" />
          <ellipse cx="217" cy="214" rx="161" ry="6" fill="#171318" opacity=".45" />
          <g className={still}>
            <animateTransform attributeName="transform" type="translate" values="0 0;0 -0.8;0 0" dur=".72s" repeatCount="indefinite" />
            <path d="M64 169h300v27H64z" fill="#24232a" />
            <rect x="56" y="74" width="222" height="104" rx="3" fill="url(#dispatch-paint)" stroke="url(#dispatch-metal)" strokeWidth="4" />
            <path d="M63 81h208v89H63z" stroke="#edc98e" strokeWidth=".8" fill="none" />
            <path d="M69 84h197v83H69z" fill="none" stroke="#fff" strokeOpacity=".09" strokeWidth="5" strokeDasharray="1 8" />
            <text x="167" y="132" textAnchor="middle" fontFamily="Georgia, serif" fontSize="17" letterSpacing="3" fill="#ffebbd">CHU CHENG</text>
            <path d="M65 176h207" stroke="#ffdf9e" strokeWidth="3" strokeDasharray="12 14" />
            <path d="M56 184h7v10h-7z" fill="#ff5341" />
            <rect x="161" y="182" width="76" height="19" rx="4" fill="url(#dispatch-metal)" />
            <path d="M176 182v19m46-19v19" stroke="#434348" strokeWidth="3" />
            <path d="M288 182V88q1-8 12-8 39 0 51 31l14 38 4 33v14h-16q-4-21-23-21t-22 21h-20Z" fill="url(#dispatch-paint)" stroke="#581221" />
            <path d="M293 104h49l-7-7h-42z" fill="#f2c276" />
            <path d="M308 112h39l12 36-51-8z" fill="url(#dispatch-glass)" stroke="#241b1e" strokeWidth="3" />
            <path d="M314 114h17l-14 24h-4z" fill="#ffffff" opacity=".18" />
            <path d="M304 110v62h46v-25M308 152h10m35-22h9v14" fill="none" stroke="#3d1520" strokeWidth="2" />
            <rect x="358" y="126" width="7" height="16" rx="3" fill="#262530" />
            <path d="M353 174h15v8h-12z" fill="#fff2bd" />
            <path d="M357 187h14v9h-14zM286 182h18v14h-18z" fill="url(#dispatch-metal)" />
          </g>
          {[94, 130, 266, 330].map(x => <Wheel key={x} x={x} />)}
        </g>
      </g>
      <rect x="4" y="18" width="432" height="240" rx="98" fill="none" stroke="#bf985c" />
    </>
  );
}
