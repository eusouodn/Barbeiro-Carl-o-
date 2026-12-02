import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import {
  AiIntelligenceIcon,
  BrandLogo,
  InstagramIcon,
  WhatsAppIcon,
} from './components/Icons';
import {
  barbershopConfig,
  buildWhatsAppUrl,
  resolveInstagramUrl,
  resolveScheduleUrl,
} from './config/barbershop';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const scheduleHref = resolveScheduleUrl();
  const whatsappHref = buildWhatsAppUrl(barbershopConfig.messages.assistant);
  const instagramHref = resolveInstagramUrl();
  const address = barbershopConfig.address.trim();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh bg-[#000000] text-white flex flex-col justify-between overflow-x-clip">
        {/* Topo minimalista com logo centralizada */}
        <motion.header
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="relative z-10 w-full bg-black px-6 pt-9 pb-4 sm:pt-14 sm:pb-6 flex flex-col items-center"
        >
          <a
            href="#top"
            aria-label={barbershopConfig.brandName}
            className="inline-flex items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black transition-opacity duration-200 hover:opacity-85"
          >
            <BrandLogo size="header" />
          </a>
          <span
            aria-hidden="true"
            className="mt-7 sm:mt-9 h-[1px] w-12 bg-gradient-to-r from-transparent via-zinc-700 to-transparent"
          />
        </motion.header>

        {/* Conteúdo Principal */}
        <main
          id="top"
          className="relative z-10 flex-1 w-full max-w-[640px] mx-auto px-5 sm:px-8 pt-4 pb-12 sm:pt-6 sm:pb-16 flex flex-col justify-center"
        >
          {/* Chamada Principal */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
            aria-labelledby="hero-heading"
            className="text-center"
          >
            <h1
              id="hero-heading"
              className="font-display text-[1.9rem] sm:text-[3rem] font-extrabold tracking-[-0.03em] text-white leading-[1.06] text-balance"
            >
              SEU ESTILO COMEÇA COM UMA BOA ESCOLHA.
            </h1>

            <p className="mt-5 sm:mt-6 text-[15px] sm:text-lg text-zinc-300 leading-relaxed max-w-lg mx-auto text-balance">
              Qualidade, estilo e atendimento pensado para você. Escolha como deseja ser atendido.
            </p>
          </motion.section>

          {/* Ações Principais: Agendamento e WhatsApp */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT }}
            aria-label="Opções de atendimento"
            className="mt-9 sm:mt-11 max-w-md w-full mx-auto flex flex-col gap-3.5 sm:gap-4"
          >
            {/* Botão Principal — Agendamento */}
            <a
              href={scheduleHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full min-h-[60px] px-6 py-4 rounded-xl bg-white text-black font-display font-bold text-sm sm:text-[15px] tracking-[0.06em] flex items-center justify-center gap-3 shadow-[0_0_40px_-10px_rgba(255,255,255,0.28)] transition-all duration-200 ease-out hover:bg-zinc-100 hover:shadow-[0_0_52px_-8px_rgba(255,255,255,0.4)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black"
            >
              <Calendar
                className="w-5 h-5 shrink-0 transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">AGENDAR HORÁRIO</span>
              <ArrowUpRight
                className="w-4 h-4 shrink-0 text-black/60 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-black"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </a>

            {/* Botão Secundário — WhatsApp */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full min-h-[58px] px-6 py-4 rounded-xl bg-black text-white border border-zinc-700/85 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] font-display font-semibold text-sm sm:text-[15px] tracking-[0.06em] flex items-center justify-center gap-3 transition-all duration-200 ease-out hover:border-zinc-400 hover:bg-[#0A0A0C] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0 text-white transition-transform duration-200 ease-out group-hover:scale-105" />
              <span className="whitespace-nowrap">FALAR PELO WHATSAPP</span>
            </a>
          </motion.section>

          {/* Seção de Atendimento com Inteligência Artificial */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT }}
            aria-labelledby="ai-heading"
            className="relative mt-11 sm:mt-14"
          >
            {/* Brilho verde suave ao redor da seção de IA */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.55, 0.95, 0.55] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -inset-[2px] rounded-[18px] bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.28),rgba(16,185,129,0.14)_55%,transparent_80%)] blur-xl"
            />

            <div className="relative rounded-2xl bg-gradient-to-b from-[#0A120E] to-[#050807] border border-emerald-400/35 shadow-[0_0_36px_-8px_rgba(52,211,153,0.34),inset_0_1px_0_0_rgba(110,231,183,0.22)] px-6 py-7 sm:px-8 sm:py-8">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-emerald-100">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-400/12 border border-emerald-400/35 shadow-[0_0_14px_-2px_rgba(52,211,153,0.45)] shrink-0">
                  <AiIntelligenceIcon className="w-3.5 h-3.5 text-emerald-300" />
                </span>
                <span>Atendimento inteligente pelo WhatsApp.</span>
              </div>

              <h2
                id="ai-heading"
                className="mt-4 font-display text-lg sm:text-[21px] font-bold tracking-[-0.015em] text-white text-balance"
              >
                SEU ATENDIMENTO, AGORA MAIS INTELIGENTE.
              </h2>

              <p className="mt-3 text-sm sm:text-[15px] text-zinc-200 leading-relaxed">
                Nosso WhatsApp conta com inteligência artificial preparada para ajudar você com
                agendamentos, horários disponíveis, serviços, valores e qualquer dúvida que tiver.
              </p>

              <div className="mt-5 pt-4 border-t border-emerald-400/15">
                <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
                  O primeiro atendimento é realizado pela inteligência artificial, e o Carlão
                  Barbeiro participa diretamente em situações específicas.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Frase de Assinatura */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.32, ease: EASE_OUT }}
            className="mt-12 sm:mt-14 flex items-center justify-center gap-4"
          >
            <span
              aria-hidden="true"
              className="h-[1px] w-8 sm:w-14 bg-gradient-to-r from-transparent to-zinc-700"
            />
            <p className="font-display text-[11px] sm:text-xs font-medium tracking-[0.24em] text-zinc-400 text-center uppercase">
              MAIS QUE UM CORTE, UMA EXPERIÊNCIA.
            </p>
            <span
              aria-hidden="true"
              className="h-[1px] w-8 sm:w-14 bg-gradient-to-l from-transparent to-zinc-700"
            />
          </motion.div>
        </main>

        {/* Rodapé Minimalista */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.36, ease: EASE_OUT }}
          className="relative z-10 w-full border-t border-white/[0.08] px-6 py-10 sm:py-12"
        >
          <div className="max-w-2xl mx-auto flex flex-col items-center gap-6 text-center">
            <BrandLogo size="footer" />

            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-xl border border-zinc-800/80 bg-[#070709] text-xs sm:text-[13px] font-display font-medium tracking-[0.15em] text-zinc-200 hover:text-white hover:border-zinc-600 hover:bg-[#0D0D10] transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black"
            >
              <InstagramIcon className="w-4 h-4 shrink-0 text-zinc-300 group-hover:text-white transition-transform duration-200 ease-out group-hover:scale-110" />
              <span className="whitespace-nowrap">ACOMPANHE NOSSO TRABALHO</span>
            </a>

            {address && (
              <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm text-zinc-400 max-w-md">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-zinc-500" aria-hidden="true" />
                <span>{address}</span>
              </p>
            )}

            <p className="text-[11px] tracking-[0.18em] text-zinc-500 uppercase">
              CARLÃO BARBEIRO © 2026.
            </p>
          </div>
        </motion.footer>
      </div>
    </MotionConfig>
  );
}
