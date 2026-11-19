import React, { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { buildWhatsAppUrl } from "../data/siteData";
import { WhatsAppIcon } from "./WhatsAppIcon";

export const WhiteningComparisonSection: React.FC = () => {
  // Posição em % da divisão (0 = 100% Depois, 100 = 100% Antes; 50 = meio a meio)
  // Aqui: lado esquerdo = Antes (amarelado), lado direito = Depois (clareado).
  const [position, setPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(98, Math.max(2, raw));
    setPosition(Math.round(clamped * 10) / 10);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(2, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(98, p + 4));
    }
  };

  const waWhiteningHref = buildWhatsAppUrl(
    "Olá, Dra. Maria Eduarda! Vi a simulação de clareamento dental no site e gostaria de agendar uma avaliação."
  );

  return (
    <section
      id="clareamento-comparativo"
      className="bg-white py-20 sm:py-28 lg:py-32 border-t border-[#010F32]/6"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Coluna Esquerda: Texto Editorial & Controles */}
          <div className="lg:col-span-5 reveal-item">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-[#B9A57B]" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#B9A57B] font-semibold">
                Clareamento Dental
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.16] text-[#010F32] mb-5">
              Transformação visual com naturalidade e equilíbrio.
            </h2>

            <p className="text-[15px] sm:text-[17px] text-[#010F32]/75 leading-[1.75] mb-8">
              Arraste o marcador sobre a imagem para comparar a diferença entre dentes
              com escurecimento natural ao longo do tempo e a luminosidade alcançada
              após um protocolo de clareamento bem indicado.
            </p>

            {/* Botões rápidos de visualização */}
            <div className="mb-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#010F32]/55 font-semibold mb-3">
                Visualização rápida
              </p>
              <div className="inline-flex flex-wrap gap-2 bg-[#F7F7F5] p-1.5 rounded-full border border-[#010F32]/8">
                <button
                  type="button"
                  onClick={() => setPosition(88)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-[0.04em] transition-all cursor-pointer ${
                    position >= 75
                      ? "bg-[#010F32] text-white shadow-sm"
                      : "text-[#010F32]/70 hover:text-[#010F32]"
                  }`}
                >
                  Antes
                </button>
                <button
                  type="button"
                  onClick={() => setPosition(50)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-[0.04em] transition-all cursor-pointer ${
                    position > 25 && position < 75
                      ? "bg-[#010F32] text-white shadow-sm"
                      : "text-[#010F32]/70 hover:text-[#010F32]"
                  }`}
                >
                  Comparar 50/50
                </button>
                <button
                  type="button"
                  onClick={() => setPosition(12)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-[0.04em] transition-all cursor-pointer ${
                    position <= 25
                      ? "bg-[#010F32] text-white shadow-sm"
                      : "text-[#010F32]/70 hover:text-[#010F32]"
                  }`}
                >
                  Depois
                </button>
              </div>
            </div>

            <a
              href={waWhiteningHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#010F32] hover:bg-[#091B47] text-white font-medium text-sm tracking-[0.04em] px-7 py-4 rounded-full transition-all duration-300 shadow-[0_12px_30px_rgba(1,15,50,0.16)] hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#B9A57B]" />
              <span>Avaliar meu clareamento</span>
            </a>

            <p className="mt-5 text-xs text-[#010F32]/55 leading-relaxed">
              * Imagem ilustrativa para demonstração de tonalidade. Cada paciente
              possui resposta individual ao clareamento, definida mediante avaliação
              clínica presencial.
            </p>
          </div>

          {/* Coluna Direita: Comparador Interativo Antes & Depois */}
          <div className="lg:col-span-7 reveal-item">
            <div className="relative p-2.5 sm:p-3.5 bg-[#F7F7F5] rounded-[24px] border border-[#010F32]/10 shadow-[0_22px_55px_rgba(1,15,50,0.09)]">
              <div
                ref={containerRef}
                role="slider"
                tabIndex={0}
                aria-label="Comparador interativo de clareamento dental: arraste para a esquerda ou direita para comparar antes e depois"
                aria-valuemin={2}
                aria-valuemax={98}
                aria-valuenow={Math.round(position)}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden select-none touch-none cursor-ew-resize bg-[#010F32]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9A57B]"
              >
                {/* Camada Base (Direita): DEPOIS — Sorriso claro e luminoso */}
                <img
                  src="/images/depois.jpeg"
                  alt="Sorriso com tonalidade clara e luminosa após clareamento dental"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                {/* Camada Sobreposta (Esquerda): ANTES — Esmalte amarelado/escurecido, recortada pelo slider */}
                <div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                >
                  <img
                    src="/images/antes.jpeg"
                    alt="Sorriso antes do clareamento dental"
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  />
                </div>

                {/* Etiquetas flutuantes Antes / Depois */}
                <div
                  className={`absolute top-4 left-4 z-10 transition-opacity duration-200 pointer-events-none ${
                    position < 16 ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 bg-[#010F32]/85 backdrop-blur-md text-white text-[11px] uppercase tracking-[0.18em] font-semibold px-3.5 py-1.5 rounded-full border border-white/15 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4C5A3]" />
                    Antes
                  </span>
                </div>

                <div
                  className={`absolute top-4 right-4 z-10 transition-opacity duration-200 pointer-events-none ${
                    position > 84 ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 bg-white/92 backdrop-blur-md text-[#010F32] text-[11px] uppercase tracking-[0.18em] font-semibold px-3.5 py-1.5 rounded-full border border-[#010F32]/10 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B9A57B]" />
                    Depois
                  </span>
                </div>

                {/* Linha divisória vertical + Alça de arraste */}
                <div
                  className="absolute inset-y-0 z-20 pointer-events-none"
                  style={{ left: `${position}%` }}
                >
                  <div className="absolute inset-y-0 -translate-x-1/2 w-[2px] bg-white shadow-[0_0_12px_rgba(1,15,50,0.45)]" />

                  <div
                    className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#010F32] text-[#B9A57B] border-2 border-white shadow-[0_6px_24px_rgba(1,15,50,0.45)] flex items-center justify-center transition-transform duration-150 ${
                      isDragging ? "scale-110" : "scale-100"
                    }`}
                  >
                    <MoveHorizontal className="w-5 h-5 stroke-[1.75]" />
                  </div>
                </div>

                {/* Dica discreta na base */}
                <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
                  <span className="inline-block bg-[#010F32]/75 backdrop-blur-sm text-white/90 text-[10px] sm:text-[11px] tracking-[0.14em] uppercase px-3.5 py-1 rounded-full border border-white/10">
                    Arraste para comparar
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
