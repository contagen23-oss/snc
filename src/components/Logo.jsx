// Logo desenhado em SVG: quadrado arredondado com contorno laranja,
// clave de sol verde e pin de localização laranja, como no site atual.
export default function Logo({ tamanho = 52 }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Somnacity"
      className="logo-icone"
    >
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="14"
        fill="#101c28"
        stroke="#ff8f1f"
        strokeWidth="3.5"
      />
      <text
        x="23"
        y="43"
        fontSize="30"
        fill="#00c853"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        {'𝄞'}
      </text>
      <path
        d="M45 17c5.2 0 9.5 4.2 9.5 9.5 0 7.2-9.5 15.5-9.5 15.5S35.5 33.7 35.5 26.5C35.5 21.2 39.8 17 45 17z"
        fill="#ff8f1f"
      />
      <circle cx="45" cy="26.5" r="3.4" fill="#101c28" />
    </svg>
  );
}
