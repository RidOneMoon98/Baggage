import DispatchTruck from "./DispatchTruck";
import { FileText, PencilLine, Stamp, BadgeCheck } from "lucide-react";

function Motion({ values, type = "translate" }: { values: string; type?: "translate" | "rotate" }) {
  return (
    <animateTransform
      attributeName="transform"
      type={type}
      values={values}
      dur="5s"
      repeatCount="indefinite"
      calcMode="spline"
      keySplines=".45 0 .55 1;.45 0 .55 1"
    />
  );
}

function Case() {
  return (
    <>
      <rect x="104" y="82" width="236" height="128" rx="36" fill="#480e20" />
      <rect x="104" y="70" width="236" height="128" rx="36" fill="#811f34" />
      <rect x="115" y="81" width="214" height="106" rx="27" fill="none" stroke="#ecc68b" strokeDasharray="4 4" />
      <path d="M340 130h9v32h-9z" fill="#ddb578" />
    </>
  );
}

const scenes = [
  <g key="materials">
    {["#41574c", "#c29352", "#f8e3c0", "#77162e"].map((color, i) => (
      <g key={color} transform={`rotate(${i * 33 - 49.5} 220 216)`}>
        <g className="motion-reduce:transform-none">
          <Motion type="rotate" values={`0 220 216;${(i - 1.5) * 9} 220 216;0 220 216`} />
          <rect x="174" y="36" width="92" height="203" rx="9" fill={color} stroke="#b38c54" />
          <path d="M184 205V47h72v158" fill="none" stroke="#fff3cf" strokeDasharray="3 4" />
          <path d="M190 64h60m-60 9h60m-60 9h60" stroke="#fff" opacity=".32" />
        </g>
      </g>
    ))}
    <circle cx="220" cy="216" r="10" fill="#e8c88a" stroke="#774521" strokeWidth="3" />
  </g>,
  <g key="cutting">
    <path d="M74 57h293v157H74z" fill="#741a30" />
    <rect x="96" y="76" width="245" height="118" rx="38" stroke="#ffe3b1" strokeDasharray="5 5" fill="none" strokeWidth="2" />
    <path d="M64 124h220" stroke="#f3f0e5" strokeWidth="5" />
    <g className="motion-reduce:transform-none">
      <Motion values="0 0;121 0;0 0" />
      <path d="M154 96l57 -65" stroke="#472e24" strokeWidth="24" strokeLinecap="round" />
      <circle cx="152" cy="93" r="33" fill="#f7e7c6" stroke="#b68845" strokeWidth="5" />
      <circle cx="152" cy="93" r="12" fill="#b68845" />
    </g>
    <path d="M90 208h260" stroke="#d7ac66" strokeWidth="10" strokeDasharray="2 8" />
  </g>,
  <g key="sewing">
    <path d="M82 212h281v18H82zM287 72h48v142h-48z" fill="#53352e" />
    <path d="M125 43h193q24 0 24 24v114h-61v-64q0-21-22-21H125z" fill="#861d36" />
    <path d="M149 94v45" stroke="#ab8147" strokeWidth="28" />
    <g className="motion-reduce:transform-none">
      <Motion values="0 0;0 28;0 0" />
      <path d="M149 127v43" stroke="#44322c" strokeWidth="4" />
      <path d="M149 125v21" stroke="#dfbc81" strokeWidth="12" />
    </g>
    <path d="M70 194h202l34 18H52z" fill="#b87950" />
    <path d="M65 202h182" stroke="#fff3cc" strokeDasharray="5 4" strokeWidth="2" />
    <circle cx="303" cy="73" r="19" fill="#f7e3bf" stroke="#c3965d" strokeWidth="5" />
    <path d="M142 66h91" stroke="#ecc184" strokeWidth="4" />
  </g>,
  <g key="branding">
    <Case />
    <Stamp x="191" y="103" width="62" height="62" color="#ffdfa1" strokeWidth="1.25" />
    <g className="motion-reduce:transform-none">
      <Motion values="0 0;0 28;0 0" />
      <path d="M198 20h48v36h-48z" fill="#573529" />
      <rect x="150" y="45" width="144" height="28" rx="6" fill="#cc9d59" stroke="#966433" />
      <path d="M160 52h120" stroke="#ffe6af" strokeWidth="3" />
    </g>
  </g>,
  <g key="quality">
    <Case />
    <g className="motion-reduce:transform-none">
      <Motion values="0 0;68 -12;0 0" />
      <path d="M252 168l56 51" stroke="#513029" strokeWidth="18" strokeLinecap="round" />
      <circle cx="210" cy="124" r="61" fill="#fff9ee" stroke="#c69b58" strokeWidth="9" />
      <BadgeCheck x="177" y="91" width="66" height="66" color="#75182d" strokeWidth="1.4" />
    </g>
  </g>,
  <DispatchTruck key="dispatch" />,
  <g key="brief">
    <path d="M80 83h280v149H80z" fill="#531123" />
    <g className="motion-reduce:transform-none">
      <Motion values="0 0;0 -25;0 0" />
      <rect x="119" y="56" width="202" height="157" rx="5" fill="#fffaf0" stroke="#c39b60" />
      <FileText x="138" y="73" width="42" height="42" color="#75182d" strokeWidth="1.3" />
      <path d="M192 84h92m-92 14h66m-112 31h139" stroke="#c39b60" strokeWidth="3" />
    </g>
    <path d="M80 83l140 96 140-96v149H80z" fill="#88213a" />
    <path d="M80 231l140-86 140 86" fill="#691329" stroke="#d9aa66" />
    <circle cx="220" cy="161" r="24" fill="#e2bc77" />
    <PencilLine x="208" y="149" width="24" height="24" color="#621528" />
  </g>,
];

export default function StageArtwork({ variant }: { variant: number }) {
  return (
    <div aria-hidden className="group/art relative mx-auto w-full max-w-md">
      {variant !== 5 && <div className="absolute inset-[7%_10%] rounded-[50%] border border-accent/30 bg-radial from-white/80 to-transparent" />}
      <svg viewBox="0 0 440 276" className="relative w-full drop-shadow-[0_14px_10px_#53321a29] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover/art:-translate-y-2 motion-safe:group-hover/art:scale-105">
        {scenes[variant]}
      </svg>
    </div>
  );
}
