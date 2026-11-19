import React from "react";
import { ArrowDownRight } from "lucide-react";
import { LogoMark } from "./LogoMark";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { buildWhatsAppUrl, SITE_CONFIG } from "../data/siteData";

export const HeroSection: React.FC = () => {
  const waHref = buildWhatsAppUrl();

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex flex-col justify-center bg-[#010F32] text-white pt-14 pb-10 lg:min-h-0 lg:block lg:pt-36 lg:pb-28 overflow-hidden"
    >
      {/* Detalhes gráficos sutis inspirados na identidade visual (arcos e pontos em dourado acetinado) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full border border-[#B9A57B]/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-[-120px] w-[520px] h-[520px] rounded-full border border-white/[0.05]"
      />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:hidden flex flex-col gap-6 pt-6 pb-10">
        <div className="order-last flex flex-col gap-6">
          <div className="flex items-start gap-3 border-b border-white/10 pb-4">
            <div className="inline-flex items-center gap-2 pt-0.5 text-[#B9A57B] shrink-0">
              <span className="text-[10px] leading-none">—</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#B9A57B]" />
            </div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#B9A57B] font-medium leading-relaxed">
              DRA. MARIA EDUARDA FERREIRA{" "}
              <span className="whitespace-nowrap">| CIRURGIÃ-DENTISTA</span>
            </p>
          </div>

          <div className="flex flex-col items-start gap-5">
            <h1 className="font-serif text-[1.8rem] sm:text-[2.5rem] leading-[1.12] tracking-[-0.015em] font-normal text-white max-w-[17ch]">
              Odontologia com cuidado, precisão e atenção a você.
            </h1>
            <p className="text-[15px] sm:text-base leading-[1.7] text-white/80 font-light max-w-xl">
              Um atendimento individualizado, que une conhecimento, acolhimento e
              dedicação à sua saúde bucal.
            </p>
            <p className="text-[10px] sm:text-[13px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#D4C5A3] font-medium max-w-xl">
              {SITE_CONFIG.services}
            </p>
            <div className="flex flex-col items-start gap-3 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-[#B9A57B] hover:bg-[#D4C5A3] text-[#010F32] font-semibold text-sm tracking-[0.04em] px-7 py-4 rounded-full transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.22)]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Agendar minha avaliação</span>
              </a>
              <a
                href="#sobre"
                className="inline-flex items-center gap-2 text-[10px] sm:text-[13px] uppercase tracking-[0.16em] text-white/75 hover:text-[#B9A57B] transition-colors py-2"
              >
                <span>Conhecer a abordagem</span>
                <ArrowDownRight className="w-4 h-4 stroke-[1.5]" />
              </a>
            </div>
          </div>

        </div>

        <div className="order-first">
          <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px] aspect-[4/5]">
            <div
              aria-hidden="true"
              className="absolute -top-4 -right-4 w-full h-full border border-[#B9A57B]/35 rounded-t-full rounded-b-2xl pointer-events-none"
            />
            <div className="relative w-full h-full overflow-hidden rounded-t-full rounded-b-2xl bg-[#091B47] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <img
                src="/images/inicial.jpeg"
                alt="Dra. Maria Eduarda Ferreira, Cirurgiã-Dentista, em seu consultório"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#010F32]/55 via-transparent to-transparent"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-6 -left-4 sm:-left-6 w-24 h-24 rounded-full bg-[#010F32] border border-[#B9A57B]/40 shadow-xl p-1.5 flex items-center justify-center"
            >
              <LogoMark variant="gold" className="w-full h-full" />
            </div>
          </div>
        </div>
      </div>
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 hidden lg:block">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-16 items-center">
          {/* Coluna Esquerda: Tipografia Editorial & CTA */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start">
            {/* Texto secundário com detalhe da identidade */}
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-7 bg-[#B9A57B]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#B9A57B]" />
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#B9A57B] font-medium">
                Dra. Maria Eduarda Ferreira | Cirurgiã-Dentista
              </p>
            </div>

            <h1 className="font-serif text-[2.25rem] sm:text-[2.85rem] lg:text-[3.25rem] xl:text-[3.6rem] leading-[1.12] tracking-[-0.015em] font-normal text-white mb-6">
              Odontologia com cuidado, precisão e atenção a você.
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.7] text-white/80 font-light max-w-xl mb-10">
              Um atendimento individualizado, que une conhecimento, acolhimento e
              dedicação à sua saúde bucal.
            </p>
            <p className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-[#D4C5A3] font-medium max-w-xl mb-8">
              {SITE_CONFIG.services}
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-[#B9A57B] hover:bg-[#D4C5A3] text-[#010F32] font-semibold text-sm tracking-[0.04em] px-7 py-4 rounded-full transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.22)] hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Agendar minha avaliação</span>
              </a>

              <a
                href="#sobre"
                className="inline-flex items-center gap-2 text-xs sm:text-[13px] uppercase tracking-[0.16em] text-white/75 hover:text-[#B9A57B] transition-colors py-2"
              >
                <span>Conhecer a abordagem</span>
                <ArrowDownRight className="w-4 h-4 stroke-[1.5]" />
              </a>
            </div>
          </div>

          {/* Coluna Direita: Fotografia Editorial */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] lg:max-w-[470px]">
              {/* Moldura arquitetônica deslocada em dourado acetinado */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -right-4 w-full h-full border border-[#B9A57B]/35 rounded-t-[200px] rounded-b-2xl pointer-events-none"
              />

              {/* Container principal da fotografia */}
              <div className="relative overflow-hidden rounded-t-[200px] rounded-b-2xl bg-[#091B47] shadow-[0_24px_60px_rgba(0,0,0,0.45)] aspect-[4/5]">
                <img
                  src="/images/inicial.jpeg"
                  alt="Dra. Maria Eduarda Ferreira, Cirurgiã-Dentista, em seu consultório"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
                {/* Vinheta sutil inferior para integração ao fundo marinho */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#010F32]/55 via-transparent to-transparent"
                />
              </div>

              {/* Selo discreto flutuante inspirado na logomarca */}
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center justify-center absolute -bottom-7 -left-7 w-28 h-28 rounded-full bg-[#010F32] border border-[#B9A57B]/40 shadow-xl p-1.5"
              >
                <LogoMark variant="gold" className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transição visual refinada para a próxima seção branca */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute bottom-0 inset-x-0 h-6 sm:h-8 bg-white rounded-t-[32px] sm:rounded-t-[48px]"
      />
    </section>
  );
};
