import React, { useState } from "react";
import { X } from "lucide-react";
import { LogoMark } from "./LogoMark";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { InstagramIcon } from "./InstagramIcon";
import { NAV_LINKS, SITE_CONFIG, buildWhatsAppUrl } from "../data/siteData";

export const Footer: React.FC = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="bg-[#010F32] text-white border-t border-white/10 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
            {/* Identidade Oficial */}
            <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col lg:flex-row items-start sm:items-center md:items-start lg:items-center gap-5">
              <LogoMark variant="light" className="w-24 h-24 shrink-0" />
              <div>
                <p className="font-serif text-xl text-white mb-1">
                  {SITE_CONFIG.professionalName}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#B9A57B] font-medium mb-2">
                  {SITE_CONFIG.role}
                </p>
                <p className="text-sm text-white/75">{SITE_CONFIG.cro}</p>
              </div>
            </div>

            {/* Navegação */}
            <div className="md:col-span-3">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B9A57B] font-semibold mb-4">
                Navegação
              </p>
              <ul className="space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-white/75 hover:text-[#B9A57B] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Canais de Atendimento */}
            <div className="md:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B9A57B] font-semibold mb-4">
                Atendimento e Canais
              </p>
              <div className="space-y-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm text-white/85 hover:text-[#B9A57B] transition-colors"
                >
                  <span className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#B9A57B]">
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>Agendamento via WhatsApp</span>
                </a>

                <div>
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-sm text-white/85 hover:text-[#B9A57B] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#B9A57B]">
                      <InstagramIcon className="w-3.5 h-3.5" />
                    </span>
                    <span>{SITE_CONFIG.instagramHandle}</span>
                  </a>
                </div>
              </div>

              <p className="text-xs text-white/55 leading-relaxed mt-5">
                Conteúdo informativo em conformidade com as normas éticas do Conselho
                Federal de Odontologia (CFO) e Conselho Regional de Odontologia de
                Pernambuco (CRO-PE).
              </p>
            </div>
          </div>

          {/* Linha Inferior */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p>
              © {currentYear} {SITE_CONFIG.professionalName}. Todos os direitos
              reservados.
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="hover:text-[#B9A57B] transition-colors underline underline-offset-4 cursor-pointer"
              >
                Política de Privacidade e Informações Institucionais
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal de Política de Privacidade e Informações Institucionais */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-[70] bg-[#010F32]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="bg-white text-[#010F32] max-w-xl w-full rounded-2xl p-7 sm:p-9 shadow-2xl border border-[#010F32]/10 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F7F7F5] hover:bg-[#010F32] text-[#010F32] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Fechar política de privacidade"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B9A57B] font-semibold mb-2">
              Informações Legais
            </p>
            <h3 id="privacy-modal-title" className="font-serif text-2xl mb-5">
              Política de Privacidade e Informações Institucionais
            </h3>

            <div className="space-y-4 text-sm text-[#010F32]/80 leading-relaxed max-h-[60vh] overflow-y-auto pr-1">
              <p>
                <strong>Responsável Técnica:</strong> {SITE_CONFIG.professionalName} —{" "}
                {SITE_CONFIG.role} ({SITE_CONFIG.cro}).
              </p>
              <p>
                <strong>Privacidade e Proteção de Dados (LGPD):</strong> Este site tem
                caráter exclusivamente institucional e informativo. Não coletamos,
                armazenamos ou processamos dados pessoais diretamente nesta página e
                não utilizamos formulários ou bancos de dados intermediários.
              </p>
              <p>
                Ao optar pelo contato via WhatsApp, o diálogo ocorre diretamente na
                plataforma oficial de mensagens com o objetivo exclusivo de orientar e
                agendar sua avaliação odontológica presencial.
              </p>
              <p>
                <strong>Ética Odontológica:</strong> As informações apresentadas neste
                endereço eletrônico respeitam integralmente o Código de Ética
                Odontológica (CFO / CRO-PE). Nenhum conteúdo substitui a consulta clínica
                individualizada para diagnóstico e definição de plano de tratamento.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
