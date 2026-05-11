import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, MapPin, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';
import Button from '../components/ui/Button';
import { EnglishDateField } from '../components/ui/EnglishDateField';
import { useTranslation } from '../contexts/LanguageContext';

type MapUiLang = 'zh' | 'en';

function googleMapsEmbedSrc(fullAddress: string, uiLang: MapUiLang): string {
  const mapLanguage = uiLang === 'zh' ? 'zh-CN' : 'en';
  const key = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY as string | undefined;
  if (key?.trim()) {
    const params = new URLSearchParams({
      key: key.trim(),
      q: fullAddress,
      zoom: '17',
      language: mapLanguage,
    });
    return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
  }
  const q = encodeURIComponent(fullAddress);
  return `https://maps.google.com/maps?q=${q}&hl=${mapLanguage}&z=17&output=embed`;
}

function googleMapsOpenUrl(fullAddress: string): string {
  const q = encodeURIComponent(fullAddress);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

function amapSearchUrl(fullAddress: string): string {
  return `https://www.amap.com/search?query=${encodeURIComponent(fullAddress)}`;
}

type FormState = {
  firstName: string;
  lastName: string;
  company: string;
  title: string;
  phone: string;
  email: string;
  productType: string;
  applicationDomain: string;
  intendedUseDescription: string;
  maxContinuousPowerKw: string;
  maxRpm: string;
  minBusVoltageVdc: string;
  maxBusVoltageVdc: string;
  peakPowerKw: string;
  peakDurationSec: string;
  targetMassKg: string;
  maxDiameterMm: string;
  maxLengthMm: string;
  requiresMultipleInvertersRedundancy: boolean;
  directDriveRequired: boolean;
  performanceOtherRequirements: string;
  coolingMedium: string;
  minCoolantTempC: string;
  maxCoolantTempC: string;
  minAmbientTempC: string;
  maxAmbientTempC: string;
  ipRating: string;
  maxAltitudeFt: string;
  environmentOtherRequirements: string;
  targetCostUsd: string;
  annualProductionVolume: string;
  firstUnitDeliveryDate: string;
};

const initialFormData: FormState = {
  firstName: '',
  lastName: '',
  company: '',
  title: '',
  phone: '',
  email: '',
  productType: '',
  applicationDomain: '',
  intendedUseDescription: '',
  maxContinuousPowerKw: '',
  maxRpm: '',
  minBusVoltageVdc: '',
  maxBusVoltageVdc: '',
  peakPowerKw: '',
  peakDurationSec: '',
  targetMassKg: '',
  maxDiameterMm: '',
  maxLengthMm: '',
  requiresMultipleInvertersRedundancy: false,
  directDriveRequired: false,
  performanceOtherRequirements: '',
  coolingMedium: '',
  minCoolantTempC: '',
  maxCoolantTempC: '',
  minAmbientTempC: '',
  maxAmbientTempC: '',
  ipRating: '',
  maxAltitudeFt: '',
  environmentOtherRequirements: '',
  targetCostUsd: '',
  annualProductionVolume: '',
  firstUnitDeliveryDate: '',
};

export default function Contact() {
  const { t, language } = useTranslation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormState>(initialFormData);

  const htmlLang = language === 'zh' ? 'zh-CN' : 'en';
  const addressDisplay = t('contact.address');

  useEffect(() => {
    const html = document.documentElement;
    const previousLang = html.getAttribute('lang') ?? 'en';
    html.setAttribute('lang', htmlLang);
    return () => {
      html.setAttribute('lang', previousLang);
    };
  }, [htmlLang]);

  const handleChange =
    (field: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const v = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
      setFormData((prev) => ({ ...prev, [field]: v }));
    };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    const form = e.currentTarget;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setIsSubmitted(true);
        return;
      }
      const errText = await res.text().catch(() => '');
      setSubmitError(res.status >= 500 ? t('contact.err.unavailable') : t('contact.err.submit'));
      if (import.meta.env.DEV && errText) console.warn('Formspree response:', errText);
    } catch {
      setSubmitError(t('contact.err.network'));
    }
  };

  const inputClass =
    'w-full bg-noee-slate-50 border-b-2 border-noee-slate-100 p-4 focus:border-noee-blue outline-none transition-all';
  const textareaClass =
    'w-full bg-noee-slate-50 border-b-2 border-noee-slate-100 p-4 focus:border-noee-blue outline-none transition-all resize-none';
  const selectClass =
    'w-full bg-noee-slate-50 border-b-2 border-noee-slate-100 p-4 focus:border-noee-blue outline-none transition-all appearance-none cursor-pointer';
  const sectionHeading = 'font-display font-medium text-sm tracking-[0.2em] text-noee-slate-900';
  const fieldLabel = 'label-tech !normal-case';

  return (
    <div lang={htmlLang} className="min-h-screen bg-white/88 pt-32 pb-32 backdrop-blur-[2px]">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-20">
          <span className="text-noee-yellow border-text font-black text-6xl md:text-8xl opacity-10 absolute -top-10 left-10 select-none">
            {t('contact.watermark')}
          </span>
          <h1 className="font-display relative z-10 text-4xl font-black leading-tight md:text-6xl">
            {t('contact.title')}
          </h1>
          <p className="mt-8 text-xl text-noee-ink/60 font-light max-w-2xl">{t('contact.subtitle')}</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-20">
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  action="https://formspree.io/f/xzdovweg"
                  method="POST"
                  onSubmit={handleSubmit}
                  className="space-y-10"
                >
                  <div className="space-y-8">
                    <h3 className={sectionHeading}>{t('contact.section.general')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.firstName')}</label>
                        <input
                          required
                          name="firstName"
                          type="text"
                          value={formData.firstName}
                          onChange={handleChange('firstName')}
                          className={inputClass}
                          placeholder={t('contact.ph.firstName')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.lastName')}</label>
                        <input
                          required
                          name="lastName"
                          type="text"
                          value={formData.lastName}
                          onChange={handleChange('lastName')}
                          className={inputClass}
                          placeholder={t('contact.ph.lastName')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.company')}</label>
                        <input
                          required
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange('company')}
                          className={inputClass}
                          placeholder={t('contact.ph.company')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.title')}</label>
                        <input
                          required
                          name="title"
                          type="text"
                          value={formData.title}
                          onChange={handleChange('title')}
                          className={inputClass}
                          placeholder={t('contact.ph.title')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.phone')}</label>
                        <input
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange('phone')}
                          className={inputClass}
                          placeholder={t('contact.ph.phone')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.email')}</label>
                        <input
                          required
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange('email')}
                          className={inputClass}
                          placeholder={t('contact.ph.email')}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <h3 className={sectionHeading}>{t('contact.section.application')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.productType')}</label>
                        <select
                          required
                          name="productType"
                          value={formData.productType}
                          onChange={handleChange('productType')}
                          className={selectClass}
                        >
                          <option value="" disabled>
                            {t('contact.opt.select')}
                          </option>
                          <option value="engine">{t('contact.product.engine')}</option>
                          <option value="generator">{t('contact.product.generator')}</option>
                          <option value="inverter">{t('contact.product.inverter')}</option>
                          <option value="turbine">{t('contact.product.turbine')}</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.applicationDomain')}</label>
                        <select
                          required
                          name="applicationDomain"
                          value={formData.applicationDomain}
                          onChange={handleChange('applicationDomain')}
                          className={selectClass}
                        >
                          <option value="" disabled>
                            {t('contact.opt.select')}
                          </option>
                          <option value="evtol">{t('contact.domain.evtol')}</option>
                          <option value="fixed_wing">{t('contact.domain.fixed_wing')}</option>
                          <option value="other">{t('contact.domain.other')}</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className={fieldLabel}>{t('contact.lbl.intendedUse')}</label>
                      <textarea
                        name="intendedUseDescription"
                        rows={4}
                        value={formData.intendedUseDescription}
                        onChange={handleChange('intendedUseDescription')}
                        className={textareaClass}
                        placeholder={t('contact.ph.intendedUse')}
                      />
                    </div>
                  </div>

                  <div className="space-y-8">
                    <h3 className={sectionHeading}>{t('contact.section.performance')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.maxContinuousPowerKw')}</label>
                        <input
                          required
                          name="maxContinuousPowerKw"
                          type="number"
                          min={0}
                          step="any"
                          value={formData.maxContinuousPowerKw}
                          onChange={handleChange('maxContinuousPowerKw')}
                          className={inputClass}
                          placeholder={t('contact.ph.kw')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.maxRpm')}</label>
                        <input
                          name="maxRpm"
                          type="number"
                          min={0}
                          step="1"
                          value={formData.maxRpm}
                          onChange={handleChange('maxRpm')}
                          className={inputClass}
                          placeholder={t('contact.ph.rpm')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.minBusVoltageVdc')}</label>
                        <input
                          name="minBusVoltageVdc"
                          type="number"
                          min={0}
                          step="any"
                          value={formData.minBusVoltageVdc}
                          onChange={handleChange('minBusVoltageVdc')}
                          className={inputClass}
                          placeholder={t('contact.ph.vdc')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.maxBusVoltageVdc')}</label>
                        <input
                          name="maxBusVoltageVdc"
                          type="number"
                          min={0}
                          step="any"
                          value={formData.maxBusVoltageVdc}
                          onChange={handleChange('maxBusVoltageVdc')}
                          className={inputClass}
                          placeholder={t('contact.ph.vdc')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.peakPowerKw')}</label>
                        <input
                          name="peakPowerKw"
                          type="number"
                          min={0}
                          step="any"
                          value={formData.peakPowerKw}
                          onChange={handleChange('peakPowerKw')}
                          className={inputClass}
                          placeholder={t('contact.ph.kw')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.peakDurationSec')}</label>
                        <input
                          name="peakDurationSec"
                          type="number"
                          min={0}
                          step="any"
                          value={formData.peakDurationSec}
                          onChange={handleChange('peakDurationSec')}
                          className={inputClass}
                          placeholder={t('contact.ph.sec')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.targetMassKg')}</label>
                        <input
                          name="targetMassKg"
                          type="number"
                          min={0}
                          step="any"
                          value={formData.targetMassKg}
                          onChange={handleChange('targetMassKg')}
                          className={inputClass}
                          placeholder={t('contact.ph.kg')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.maxDiameterMm')}</label>
                        <input
                          name="maxDiameterMm"
                          type="number"
                          min={0}
                          step="any"
                          value={formData.maxDiameterMm}
                          onChange={handleChange('maxDiameterMm')}
                          className={inputClass}
                          placeholder={t('contact.ph.mm')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.maxLengthMm')}</label>
                        <input
                          name="maxLengthMm"
                          type="number"
                          min={0}
                          step="any"
                          value={formData.maxLengthMm}
                          onChange={handleChange('maxLengthMm')}
                          className={inputClass}
                          placeholder={t('contact.ph.mm')}
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="label-tech !normal-case flex cursor-pointer items-start gap-3 font-normal">
                        <input
                          name="requiresMultipleInvertersRedundancy"
                          type="checkbox"
                          checked={formData.requiresMultipleInvertersRedundancy}
                          onChange={handleChange('requiresMultipleInvertersRedundancy')}
                          className="mt-1 h-4 w-4 shrink-0 accent-noee-blue"
                        />
                        <span className="text-sm text-noee-ink/80">{t('contact.cb.redundancy')}</span>
                      </label>
                      <label className="label-tech !normal-case flex cursor-pointer items-start gap-3 font-normal">
                        <input
                          name="directDriveRequired"
                          type="checkbox"
                          checked={formData.directDriveRequired}
                          onChange={handleChange('directDriveRequired')}
                          className="mt-1 h-4 w-4 shrink-0 accent-noee-blue"
                        />
                        <span className="text-sm text-noee-ink/80">{t('contact.cb.directDrive')}</span>
                      </label>
                    </div>

                    <div className="space-y-2">
                      <label className={fieldLabel}>{t('contact.lbl.performanceOther')}</label>
                      <textarea
                        name="performanceOtherRequirements"
                        rows={4}
                        value={formData.performanceOtherRequirements}
                        onChange={handleChange('performanceOtherRequirements')}
                        className={textareaClass}
                        placeholder={t('contact.ph.performanceOther')}
                      />
                    </div>
                  </div>

                  <div className="space-y-8">
                    <h3 className={sectionHeading}>{t('contact.section.environment')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.coolingMedium')}</label>
                        <input
                          name="coolingMedium"
                          type="text"
                          value={formData.coolingMedium}
                          onChange={handleChange('coolingMedium')}
                          className={inputClass}
                          placeholder={t('contact.ph.coolingMedium')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.minCoolantTempC')}</label>
                        <input
                          name="minCoolantTempC"
                          type="number"
                          step="any"
                          value={formData.minCoolantTempC}
                          onChange={handleChange('minCoolantTempC')}
                          className={inputClass}
                          placeholder={t('contact.ph.degc')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.maxCoolantTempC')}</label>
                        <input
                          name="maxCoolantTempC"
                          type="number"
                          step="any"
                          value={formData.maxCoolantTempC}
                          onChange={handleChange('maxCoolantTempC')}
                          className={inputClass}
                          placeholder={t('contact.ph.degc')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.minAmbientTempC')}</label>
                        <input
                          name="minAmbientTempC"
                          type="number"
                          step="any"
                          value={formData.minAmbientTempC}
                          onChange={handleChange('minAmbientTempC')}
                          className={inputClass}
                          placeholder={t('contact.ph.degc')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.maxAmbientTempC')}</label>
                        <input
                          name="maxAmbientTempC"
                          type="number"
                          step="any"
                          value={formData.maxAmbientTempC}
                          onChange={handleChange('maxAmbientTempC')}
                          className={inputClass}
                          placeholder={t('contact.ph.degc')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.ipRating')}</label>
                        <input
                          name="ipRating"
                          type="text"
                          value={formData.ipRating}
                          onChange={handleChange('ipRating')}
                          className={inputClass}
                          placeholder={t('contact.ph.ipRating')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.maxAltitudeFt')}</label>
                        <input
                          name="maxAltitudeFt"
                          type="number"
                          min={0}
                          step="any"
                          value={formData.maxAltitudeFt}
                          onChange={handleChange('maxAltitudeFt')}
                          className={inputClass}
                          placeholder={t('contact.ph.ft')}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className={fieldLabel}>{t('contact.lbl.environmentOther')}</label>
                      <textarea
                        name="environmentOtherRequirements"
                        rows={4}
                        value={formData.environmentOtherRequirements}
                        onChange={handleChange('environmentOtherRequirements')}
                        className={textareaClass}
                        placeholder={t('contact.ph.environmentOther')}
                      />
                    </div>
                  </div>

                  <div className="space-y-8">
                    <h3 className={sectionHeading}>{t('contact.section.cost')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.targetCostUsd')}</label>
                        <input
                          name="targetCostUsd"
                          type="number"
                          min={0}
                          step="any"
                          value={formData.targetCostUsd}
                          onChange={handleChange('targetCostUsd')}
                          className={inputClass}
                          placeholder={t('contact.ph.usd')}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={fieldLabel}>{t('contact.lbl.annualProductionVolume')}</label>
                        <input
                          name="annualProductionVolume"
                          type="number"
                          min={0}
                          step="1"
                          value={formData.annualProductionVolume}
                          onChange={handleChange('annualProductionVolume')}
                          className={inputClass}
                          placeholder={t('contact.ph.unitsPerYear')}
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className={fieldLabel}>{t('contact.lbl.firstUnitDeliveryDate')}</label>
                        <EnglishDateField
                          name="firstUnitDeliveryDate"
                          value={formData.firstUnitDeliveryDate}
                          onChange={(v) =>
                            setFormData((prev) => ({ ...prev, firstUnitDeliveryDate: v }))
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
                    >
                      <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-600" aria-hidden />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <Button type="submit" variant="primary" className="w-full md:w-auto h-16 px-12">
                    {t('contact.submit')} <Send size={18} />
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-noee-silver/50 p-12 text-center space-y-8 border-2 border-noee-yellow/30"
                >
                  <div className="w-20 h-20 bg-noee-yellow mx-auto flex items-center justify-center rounded-full">
                    <CheckCircle2 size={40} className="text-noee-ink" />
                  </div>
                  <h2 className="font-display font-bold text-3xl">{t('contact.success.title')}</h2>
                  <p className="text-noee-ink/60 max-w-sm mx-auto">{t('contact.success.body')}</p>
                  <Button
                    variant="outline"
                    className="hover:border-noee-slate-200 hover:bg-noee-slate-50 hover:text-noee-slate-900"
                    onClick={() => {
                      setFormData(initialFormData);
                      setIsSubmitted(false);
                    }}
                  >
                    {t('contact.success.again')}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:w-80 space-y-16">
            <div className="space-y-4 overflow-hidden border border-noee-slate-100 border-l-4 border-l-noee-blue bg-white shadow-sm">
              <div className="border-b border-noee-slate-100 bg-noee-blue/5 px-6 py-4">
                <h4 className="font-display flex items-center gap-2 text-sm font-medium tracking-[0.2em] text-noee-slate-900">
                  <MapPin size={16} className="shrink-0 text-noee-blue" /> {t('contact.map.title')}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-noee-ink/65">{addressDisplay}</p>
              </div>
              <div className="px-2 pb-2">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-sm bg-noee-slate-100 ring-1 ring-noee-slate-100">
                  <iframe
                    title={`${t('contact.map.title')} · ${addressDisplay}`}
                    className="absolute inset-0 h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    src={googleMapsEmbedSrc(addressDisplay, language)}
                  />
                </div>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
                  <a
                    href={googleMapsOpenUrl(addressDisplay)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide text-noee-blue transition-colors hover:text-noee-slate-900 normal-case"
                  >
                    {t('contact.map.openGoogle')}
                    <ExternalLink size={14} aria-hidden />
                  </a>
                  <a
                    href={amapSearchUrl(addressDisplay)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide text-noee-blue transition-colors hover:text-noee-slate-900 normal-case"
                  >
                    {t('contact.map.openAmap')}
                    <ExternalLink size={14} aria-hidden />
                  </a>
                </div>
                <p className="mt-2 text-[10px] leading-relaxed text-noee-ink/50">{t('contact.map.note')}</p>
              </div>
            </div>

            <div className="p-8 border border-noee-ink/5 space-y-4">
              <div className="flex items-center gap-2 text-noee-ink/40">
                <AlertCircle size={14} />
                <span className="text-[10px] font-bold tracking-wide normal-case">{t('contact.nda.title')}</span>
              </div>
              <p className="text-[10px] leading-relaxed text-noee-ink/60">{t('contact.nda.body')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
