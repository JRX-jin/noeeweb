import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useTranslation } from '../../contexts/LanguageContext';
import { Logo } from './Logo';
import wechatQr from '../../assets/wechat-qr.png';
import footerAmbient from '../../assets/IMG_0835.JPG';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="relative isolate overflow-hidden border-t border-noee-slate-100 bg-noee-white pt-24 pb-12">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-no-repeat translate-y-[5%] scale-[1.04]"
        style={{
          backgroundImage: `url(${footerAmbient})`,
          backgroundPosition: 'center 82%',
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.52 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-noee-white via-noee-white/88 to-noee-white/25"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          <div className="md:col-span-4 space-y-8">
            <Link to="/" className="flex items-center gap-3 group">
              <Logo className="h-14 w-auto text-noee-slate-900" />
            </Link>
            <p className="text-xs text-noee-slate-500 leading-relaxed font-light max-w-xs">
              {t('footer.desc')}
            </p>
          </div>

          <div className="md:col-span-2 space-y-8">
            <h4 className="text-[10px] font-bold tracking-wide !text-black normal-case">{t('footer.products')}</h4>
            <ul className="space-y-4 text-[11px] font-medium tracking-wide text-noee-slate-400 normal-case">
              <li><Link to="/products/maya20" className="hover:text-noee-blue transition-colors">Maya 20</Link></li>
              <li><Link to="/products/maya70" className="hover:text-noee-blue transition-colors">Maya 70</Link></li>
              <li><Link to="/products/maya80" className="hover:text-noee-blue transition-colors">Maya 80</Link></li>
              <li><Link to="/products/maya120" className="hover:text-noee-blue transition-colors">Maya 120</Link></li>
              <li><Link to="/products/maya190" className="hover:text-noee-blue transition-colors">Maya 190</Link></li>
              <li><Link to="/products/maya200" className="hover:text-noee-blue transition-colors">Maya 200</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-8">
            <h4 className="text-[10px] font-bold tracking-wide !text-black normal-case">{t('footer.about')}</h4>
            <ul className="space-y-4 text-[11px] font-medium tracking-wide text-noee-slate-400 normal-case">
              <li>
                <Link to="/about" className="hover:text-noee-blue transition-colors">
                  {t('footer.navAbout')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-8">
            <h4 className="text-[10px] font-bold tracking-wide !text-black normal-case">
              {t('footer.contact')}
            </h4>
            <ul className="space-y-6">
              <li className="flex gap-4 text-[11px] text-noee-slate-400">
                <MapPin size={16} className="shrink-0 text-noee-blue" />
                <span className="font-bold normal-case tracking-wide leading-relaxed">{t('footer.address')}</span>
              </li>
              <li className="flex gap-4 text-[11px] text-noee-slate-400">
                <Mail size={16} className="shrink-0 text-noee-blue" />
                <span className="font-bold tracking-widest">NOEE@teamnoee.com</span>
              </li>
              <li className="flex gap-4 text-[11px] text-noee-slate-400">
                <Linkedin size={16} className="shrink-0 text-noee-blue" />
                <a
                  href="https://www.linkedin.com/in/alice-j-880792185/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-noee-blue uppercase tracking-widest transition-colors font-bold"
                >
                  LinkedIn Official
                </a>
              </li>
            </ul>
            <div className="rounded-sm border border-noee-blue/10 bg-noee-blue/5 p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <MessageCircle
                      className="h-5 w-5 shrink-0 text-[#07C160]"
                      strokeWidth={2}
                      aria-hidden
                    />
                    <span className="text-[10px] font-black tracking-wide text-noee-blue normal-case">
                      {t('footer.wechat.title')}
                    </span>
                  </div>
                  <p className="text-[10px] font-medium leading-relaxed text-noee-slate-600">
                    {t('footer.wechat.desc')}
                  </p>
                </div>
                <div className="flex shrink-0 justify-center sm:justify-end">
                  <img
                    src={wechatQr}
                    alt={t('footer.wechat.title')}
                    width={88}
                    height={88}
                    className="h-[88px] w-[88px] rounded-md bg-white object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-noee-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] uppercase tracking-[0.4em] font-medium text-noee-slate-300">
          <p className="max-w-xl text-left text-[9px] font-medium uppercase leading-normal tracking-[0.4em] text-noee-slate-300 transition-colors hover:text-noee-slate-900">
            {t('footer.copyright_line')}
          </p>
          <div className="flex gap-10">
            <Link to="#" className="hover:text-noee-slate-900 transition-colors">GDPR Compliance</Link>
            <Link to="#" className="hover:text-noee-slate-900 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-noee-slate-900 transition-colors">Legal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
