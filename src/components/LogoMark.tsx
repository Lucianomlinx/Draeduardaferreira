import React from "react";

interface LogoMarkProps {
  variant?: "light" | "dark" | "gold";
  className?: string;
  showCircleText?: boolean;
}

/**
 * Emblema oficial da Dra. Mª Eduarda Ferreira | Cirurgiã-Dentista.
 * Reproduz fielmente o selo circular tipográfico e o monograma caligráfico central.
 */
export const LogoMark: React.FC<LogoMarkProps> = ({
  variant = "light",
  className = "w-28 h-28",
  showCircleText = true,
}) => {
  const strokeColor =
    variant === "light" ? "#FFFFFF" : variant === "gold" ? "#B9A57B" : "#010F32";

  const idSuffix = React.useId().replace(/:/g, "");
  const topArcId = `top-arc-${idSuffix}`;
  const bottomArcId = `bottom-arc-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Logomarca Dra. Maria Eduarda Ferreira — Cirurgiã-Dentista"
    >
      <defs>
        {/* Arco superior para DRA. Mª EDUARDA FERREIRA */}
        <path id={topArcId} d="M 35 103 A 86 86 0 0 1 205 103" />
        {/* Arco inferior para CIRURGIÃ-DENTISTA (sentido anti-horário para leitura correta) */}
        <path id={bottomArcId} d="M 39 154 A 88 88 0 0 0 201 154" />
      </defs>

      {showCircleText && (
        <>
          {/* Texto superior */}
          <text
            fill={strokeColor}
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="16.2"
            fontWeight="500"
            letterSpacing="1.6"
          >
            <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
              DRA. Mª EDUARDA FERREIRA
            </textPath>
          </text>

          {/* Texto inferior */}
          <text
            fill={strokeColor}
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="13.5"
            fontWeight="500"
            letterSpacing="2.4"
          >
            <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
              CIRURGIÃ-DENTISTA
            </textPath>
          </text>

          {/* Linhas laterais e pontos às 9h e 3h */}
          <path
            d="M 32.5 107 A 88 88 0 0 0 31.2 117.5"
            stroke={strokeColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="31.2" cy="126.5" r="2.6" fill={strokeColor} />
          <path
            d="M 31.6 135.5 A 88 88 0 0 0 38.5 161"
            stroke={strokeColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          <path
            d="M 207.5 107 A 88 88 0 0 1 208.8 117.5"
            stroke={strokeColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="208.8" cy="126.5" r="2.6" fill={strokeColor} />
          <path
            d="M 208.4 135.5 A 88 88 0 0 1 201.5 161"
            stroke={strokeColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Monograma caligráfico central: contorno de dente integrando o "m" cursivo */}
      <g transform="translate(0, 2)">
        {/* Lado esquerdo do dente com ponta inferior suave */}
        <path
          d="M 103 166
             C 92 162, 82 135, 81 112
             C 80 91, 93 79, 107 82
             C 118 84, 126 92, 134 91
             C 143 90, 152 83, 158 88
             C 166 94, 162 125, 154 148
             C 146 169, 133 173, 127 166
             C 121 159, 126 142, 135 129
             C 142 119, 146 111, 142 108
             C 138 105, 127 117, 118 128
             C 122 116, 125 108, 120 107
             C 115 106, 105 119, 98 129
             C 103 119, 107 110, 103 108
             C 99 106, 93 116, 89 124"
          stroke={strokeColor}
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Ligação superior suave completando a coroa do dente */}
        <path
          d="M 129 91 C 141 85, 153 84, 159 90"
          stroke={strokeColor}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};

interface HeaderLogoProps {
  variant?: "light" | "dark";
}

export const HeaderLogo: React.FC<HeaderLogoProps> = ({ variant = "dark" }) => {
  const isLight = variant === "light";

  return (
    <a
      href="#inicio"
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9A57B] rounded-sm"
      aria-label="Ir para o início — Dra. Maria Eduarda Ferreira"
    >
      <LogoMark
        variant={isLight ? "light" : "dark"}
        className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="flex flex-col leading-tight">
        <span
          className={`font-serif text-[15px] sm:text-base tracking-[0.02em] font-medium transition-colors duration-300 ${
            isLight ? "text-white" : "text-[#010F32]"
          }`}
        >
          Dra. Maria Eduarda Ferreira
        </span>
        <span
          className={`text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-medium transition-colors duration-300 ${
            isLight ? "text-[#B9A57B]" : "text-[#B9A57B]"
          }`}
        >
          Cirurgiã-Dentista
        </span>
      </div>
    </a>
  );
};
