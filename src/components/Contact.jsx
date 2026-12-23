import React from 'react';
import { Mail, MessageCircle, Linkedin, Instagram, Copy, Check, Heart } from 'lucide-react';
import { Reveal } from './Reveal';
import {
  FluffyCloud,
  FlowerDoodle,
  SparkleStar,
  PuffyStar,
  MiniHeart,
} from './DecorativeElements';
import { useTheme } from '../context/ThemeContext';

export function Contact({ contact = {}, onNotify }) {
  const { isDark } = useTheme();
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      onNotify && onNotify('Alamat email berhasil disalin!', 'success');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onNotify && onNotify(contact.email, 'info');
    }
  };

  return (
    <section
      id="contact"
      className={`relative overflow-hidden pt-16 sm:pt-24 pb-16 polkadot-blue transition-colors duration-500 ${
        isDark ? 'bg-[#26233B]' : 'bg-[#E1F0FA]'
      }`}
    >
      {/* Dreamy Pastel Organic Blobs */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full animate-blob-morph opacity-65 ${
          isDark ? 'bg-[#5A446E]/45' : 'bg-[#F5C6D6]/65'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-20 -right-16 w-80 h-80 rounded-full animate-blob-morph opacity-60 ${
          isDark ? 'bg-[#4B3A5E]/40' : 'bg-[#DCD1F1]/70'
        }`}
        style={{ animationDelay: '-5s' }}
      />

      <FluffyCloud
        className="pointer-events-none hidden md:block absolute top-14 left-[7%] w-28 h-16 opacity-90 animate-float-slow"
        color={isDark ? '#3B3252' : '#FFFCF7'}
        accentColor="#BFDDF2"
      />
      <FluffyCloud
        className="pointer-events-none hidden md:block absolute bottom-20 right-[6%] w-32 h-20 opacity-90 animate-float-reverse"
        color={isDark ? '#3B3252' : '#FFFCF7'}
        accentColor="#F5C6D6"
      />
      <FlowerDoodle
        className="pointer-events-none hidden sm:block absolute top-24 right-[10%] w-14 h-14 animate-spin-slow opacity-95"
        petalColor="#F8E5A5"
        centerColor="#F5C6D6"
        strokeColor={isDark ? '#26233B' : '#FFFCF7'}
      />
      <SparkleStar
        className="pointer-events-none absolute bottom-28 left-[14%] w-10 h-10 animate-twinkle"
        color="#F8E5A5"
        strokeColor={isDark ? '#26233B' : '#FFFCF7'}
      />
      <PuffyStar
        className="pointer-events-none hidden lg:block absolute top-1/2 left-[4%] w-9 h-9 animate-wiggle-soft"
        color="#C6D8BB"
        strokeColor={isDark ? '#26233B' : '#FFFCF7'}
      />
      <MiniHeart
        className="pointer-events-none hidden sm:block absolute top-16 left-[24%] w-8 h-8 animate-float-reverse"
        color="#F5C6D6"
        strokeColor={isDark ? '#26233B' : '#FFFCF7'}
      />

      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center relative z-10">
        <Reveal>
          <div
            className={`clay-card rounded-[3rem] p-8 sm:p-12 lg:p-14 ${
              isDark ? 'bg-[#302944]/95' : 'bg-[#FFFCF7]/95'
            }`}
          >
            <span
              className={`clay-sticker inline-flex items-center gap-2 font-playful text-xs uppercase tracking-[0.16em] font-semibold px-4 py-1.5 rounded-full -rotate-2 mb-5 ${
                isDark ? 'bg-[#5A446E] text-[#F5C6D6]' : 'bg-[#F5C6D6] text-[#3A2E39]'
              }`}
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>07 / Say Hello!</span>
            </span>

            <h2
              className={`font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] max-w-3xl mx-auto mb-5 text-pop-shadow ${
                isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'
              }`}
            >
              {contact.headline || "Let's Connect and Create Something Meaningful."}
            </h2>

            <p
              className={`text-sm sm:text-lg max-w-xl mx-auto mb-9 leading-relaxed font-semibold ${
                isDark ? 'text-[#DDD2EA]' : 'text-[#544653]'
              }`}
            >
              {contact.description ||
                'Terbuka untuk peluang kolaborasi, magang, manajemen media sosial, e-commerce, live commerce, maupun diskusi seputar bisnis dan komunikasi digital.'}
            </p>

            {/* Chunky 3D Puffy Clay Contact Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-9">
              {contact.whatsapp && (
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group clay-btn font-display inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-[#C6D8BB] text-[#2B4326] -rotate-1 hover:rotate-0"
                >
                  <MessageCircle className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                  <span>WhatsApp</span>
                </a>
              )}

              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="group clay-btn font-display inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-[#F8E5A5] text-[#3A2E39] rotate-1 hover:rotate-0"
                >
                  <Mail className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                  <span>Email</span>
                </a>
              )}

              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group clay-btn font-display inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-[#BFDDF2] text-[#2F3E4E] -rotate-1 hover:rotate-0"
                >
                  <Linkedin className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                  <span>LinkedIn</span>
                </a>
              )}

              {contact.instagram && (
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group clay-btn font-display inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-[#F5C6D6] text-[#3A2E39] rotate-1 hover:rotate-0"
                >
                  <Instagram className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                  <span>Instagram</span>
                </a>
              )}
            </div>

            {/* Direct Contact Details Pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
              {contact.whatsappNumber && (
                <span
                  className={`clay-pill font-playful px-4 py-2 rounded-full font-semibold ${
                    isDark
                      ? 'bg-[#3B3252] text-[#CFC2DC]'
                      : 'bg-[#FFF7EB] text-[#544653]'
                  }`}
                >
                  WA: <strong className={isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'}>{contact.whatsappNumber}</strong>
                </span>
              )}
              {contact.email && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`clay-pill font-playful inline-flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-transform duration-200 hover:scale-105 active:scale-95 ${
                    isDark
                      ? 'bg-[#3B3252] text-[#CFC2DC]'
                      : 'bg-[#FFF7EB] text-[#544653] hover:bg-[#FDF2CC]'
                  }`}
                >
                  <span>
                    Email: <strong className={isDark ? 'text-[#F5EEF8]' : 'text-[#3A2E39]'}>{contact.email}</strong>
                  </span>
                  {copied ? (
                    <Check className="w-4 h-4 text-[#467A3C]" />
                  ) : (
                    <Copy className="w-4 h-4 opacity-70" />
                  )}
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
