
import React, { useState, useMemo, useEffect } from 'react';
import { SERVICES, CLINIC_PHONE_NUMBER } from '../constants';

type SkinType = 'oily' | 'dry' | 'normal' | 'sensitive';
type Concern = 'acne' | 'wrinkles' | 'pigmentation' | 'dullness';
type Step = 'skinType' | 'concern' | 'result' | 'userInfo';

interface Recommendation {
  serviceIds: number[];
  reason: string;
}

const ADVISOR_RULES: Record<SkinType, Record<Concern, Recommendation>> = {
  oily: {
    acne: { serviceIds: [7], reason: "للبشرة الدهنية المعرضة لحب الشباب، يعتبر الليزر الكربوني مثالياً لتنظيف المسام بعمق وتقليل الإفرازات الدهنية." },
    pigmentation: { serviceIds: [5], reason: "للتصبغات في البشرة الدهنية، يساعد التقشير الكيميائي على إزالة الطبقات السطحية وكشف بشرة أفتح وأكثر تجانساً." },
    wrinkles: { serviceIds: [3], reason: "للتجاعيد في البشرة الدهنية، يعمل البوتوكس على إرخاء العضلات المسببة للخطوط التعبيرية، مما يمنح مظهراً أكثر شباباً." },
    dullness: { serviceIds: [1, 7], reason: "لمعالجة الشحوب في البشرة الدهنية، يجمع الهايدرافيشل لترطيب البشرة مع الليزر الكربوني لتضييق المسام ومنحها إشراقة فورية." },
  },
  dry: {
    acne: { serviceIds: [1, 5], reason: "للبشرة الجافة التي تعاني من حب الشباب، يوفر الهايدرافيشل ترطيباً عميقاً بينما يعمل التقشير الكيميائي بلطف على تجديد الخلايا." },
    pigmentation: { serviceIds: [2, 5], reason: "للتصبغات في البشرة الجافة، يغذي الميزوثيرابي البشرة بالفيتامينات الأساسية بينما يستهدف التقشير الكيميائي البقع الداكنة." },
    wrinkles: { serviceIds: [6, 3], reason: "لمقاومة التجاعيد في البشرة الجافة، يعيد الفيلر الامتلاء الطبيعي للوجه بينما يخفف البوتوكس من حدة الخطوط التعبيرية." },
    dullness: { serviceIds: [1, 2], reason: "لإعادة النضارة للبشرة الجافة الباهتة، يعتبر الهايدرافيشل للترطيب الفوري مع الميزوثيرابي للتغذية العميقة هو الحل الأمثل." },
  },
  normal: {
    acne: { serviceIds: [7], reason: "حتى البشرة العادية قد تعاني من حب الشباب، والليزر الكربوني هو الحل الأمثل لتنقية المسام والحفاظ على توازنها." },
    pigmentation: { serviceIds: [5], reason: "للتصبغات الخفيفة، يعمل التقشير الكيميائي على توحيد لون البشرة العادية ومنحها إشراقة متجددة." },
    wrinkles: { serviceIds: [3, 2], reason: "للحفاظ على شباب البشرة العادية، يقلل البوتوكس من الخطوط الدقيقة ويوفر الميزوثيرابي تغذية وقائية." },
    dullness: { serviceIds: [1], reason: "للحفاظ على إشراقة البشرة العادية، يعتبر الهايدرافيشل علاجاً مثالياً لترطيب عميق وتنظيف فعال." },
  },
  sensitive: {
    acne: { serviceIds: [1], reason: "للبشرة الحساسة المعرضة للحبوب، يوفر الهايدرافيشل تنظيفاً لطيفاً وعميقاً دون التسبب في تهيج." },
    pigmentation: { serviceIds: [2], reason: "لمعالجة التصبغات في البشرة الحساسة، يقدم الميزوثيرابي حلاً آمناً لتفتيح البشرة وتغذيتها بلطف." },
    wrinkles: { serviceIds: [2, 6], reason: "للتجاعيد في البشرة الحساسة، يغذي الميزوثيرابي البشرة بلطف بينما يمكن استخدام الفيلر بحذر لإضافة امتلاء طبيعي." },
    dullness: { serviceIds: [1, 2], reason: "لإعادة الحيوية للبشرة الحساسة، يوفر الهايدرافيشل ترطيباً آمناً ويعمل الميزوثيرابي على تغذيتها بأهم العناصر." },
  }
};


interface AIAdvisorProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIAdvisor: React.FC<AIAdvisorProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<Step>('skinType');
  const [skinType, setSkinType] = useState<SkinType | null>(null);
  const [concern, setConcern] = useState<Concern | null>(null);
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShow(true);
      // Reset on open
      setStep('skinType');
      setSkinType(null);
      setConcern(null);
      setRecommendation(null);
      setFullName('');
      setPhoneNumber('');
    } else {
      setTimeout(() => setShow(false), 300);
    }
  }, [isOpen]);

  const isUserInfoValid = useMemo(() => {
    const phoneTrimmed = phoneNumber.trim();
    return fullName.trim() !== '' && phoneTrimmed.length >= 10 && phoneTrimmed.length <= 15;
  }, [fullName, phoneNumber]);
  
  const handleSelectSkinType = (type: SkinType) => {
    setSkinType(type);
    setStep('concern');
  };

  const handleSelectConcern = (selectedConcern: Concern) => {
    if (skinType) {
      setConcern(selectedConcern);
      const result = ADVISOR_RULES[skinType][selectedConcern];
      setRecommendation(result);
      setStep('result');
    }
  };
  
  const handleProceedToUserInfo = () => {
      setStep('userInfo');
  }

  const handleFullNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitizedValue = e.target.value.replace(/[^a-zA-Z\u0600-\u06FF\s]/g, '');
    setFullName(sanitizedValue);
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitizedValue = e.target.value.replace(/[^0-9]/g, '');
    if (sanitizedValue.length <= 15) {
      setPhoneNumber(sanitizedValue);
    }
  };

  const handleConfirmBooking = () => {
    if (!recommendation || !isUserInfoValid) return;

    const recommendedServices = SERVICES
      .filter(s => recommendation.serviceIds.includes(s.id))
      .map(s => `• ${s.name}`)
      .join('\n');

    const message = `مرحباً Solo Beauty 👋
أجريت تحليل البشرة الذكي وأرغب بحجز موعد.

👤 الاسم: ${fullName}
📞 الرقم: ${phoneNumber}

الخطة الموصى بها:
${recommendedServices}`;
    
    const whatsappUrl = `https://wa.me/${CLINIC_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };
  
  const resetFlow = () => {
    setStep('skinType');
    setSkinType(null);
    setConcern(null);
    setRecommendation(null);
    setFullName('');
    setPhoneNumber('');
  }


  const renderStep = () => {
    switch (step) {
      case 'skinType':
        return (
          <div className="animate-fade-in-up">
            <h3 className="font-sans font-semibold text-lg mb-4 text-white">١. ما هو نوع بشرتك؟</h3>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => handleSelectSkinType('oily')} className="p-4 bg-white/20 border border-white/30 rounded-lg text-white hover:bg-brand-gold/80 hover:text-brand-dark transition-all">دهنية</button>
              <button onClick={() => handleSelectSkinType('dry')} className="p-4 bg-white/20 border border-white/30 rounded-lg text-white hover:bg-brand-gold/80 hover:text-brand-dark transition-all">جافة</button>
              <button onClick={() => handleSelectSkinType('normal')} className="p-4 bg-white/20 border border-white/30 rounded-lg text-white hover:bg-brand-gold/80 hover:text-brand-dark transition-all">عادية</button>
              <button onClick={() => handleSelectSkinType('sensitive')} className="p-4 bg-white/20 border border-white/30 rounded-lg text-white hover:bg-brand-gold/80 hover:text-brand-dark transition-all">حساسة</button>
            </div>
          </div>
        );
      case 'concern':
        return (
          <div className="animate-fade-in-up">
            <h3 className="font-sans font-semibold text-lg mb-4 text-white">٢. ما هو همك الأساسي؟</h3>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => handleSelectConcern('acne')} className="p-4 bg-white/20 border border-white/30 rounded-lg text-white hover:bg-brand-gold/80 hover:text-brand-dark transition-all">حب الشباب</button>
              <button onClick={() => handleSelectConcern('wrinkles')} className="p-4 bg-white/20 border border-white/30 rounded-lg text-white hover:bg-brand-gold/80 hover:text-brand-dark transition-all">التجاعيد</button>
              <button onClick={() => handleSelectConcern('pigmentation')} className="p-4 bg-white/20 border border-white/30 rounded-lg text-white hover:bg-brand-gold/80 hover:text-brand-dark transition-all">التصبغات</button>
              <button onClick={() => handleSelectConcern('dullness')} className="p-4 bg-white/20 border border-white/30 rounded-lg text-white hover:bg-brand-gold/80 hover:text-brand-dark transition-all">الشحوب</button>
            </div>
          </div>
        );
      case 'result':
        if (!recommendation) return null;
        const recommendedServices = SERVICES.filter(s => recommendation.serviceIds.includes(s.id));
        const totalCost = recommendedServices.reduce((acc, s) => acc + s.price, 0);

        return (
          <div className="text-center animate-fade-in-up">
            <h3 className="font-sans font-semibold text-lg mb-2 text-white">توصيتنا لكِ</h3>
            <div className="bg-black/20 p-4 rounded-lg mb-4">
              {recommendedServices.map(service => (
                <div key={service.id} className="py-2 border-b border-white/20 last:border-b-0">
                  <p className="font-serif text-2xl font-bold text-brand-gold">{service.name}</p>
                  <p className="text-sm text-white/80">{service.price.toLocaleString('ar-IQ')} د.ع</p>
                </div>
              ))}
              <div className="mt-4 pt-2">
                 <p className="font-serif text-xl font-bold text-white">المجموع: {totalCost.toLocaleString('ar-IQ')} د.ع</p>
              </div>
            </div>
            <div className="bg-white/10 p-4 rounded-lg mb-6">
                <p className="font-sans text-sm text-white/90 leading-relaxed">{recommendation.reason}</p>
            </div>
            <button
              onClick={handleProceedToUserInfo}
              className="w-full bg-brand-gold text-brand-dark font-sans font-semibold py-3 px-10 rounded-full text-lg transition-all duration-300 ease-in-out hover:bg-brand-gold-light hover:shadow-glow-gold-md"
            >
              أكملي الحجز
            </button>
          </div>
        );
        case 'userInfo':
            return (
              <div className="animate-fade-in-up">
                <h3 className="font-sans font-semibold text-lg mb-4 text-white">٣. خطوة أخيرة...</h3>
                <div className="space-y-4">
                  <input type="text" placeholder="الاسم الكامل" value={fullName} onChange={handleFullNameChange} className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all duration-300"/>
                  <input type="tel" placeholder="...0770 123 4567" value={phoneNumber} onChange={handlePhoneNumberChange} maxLength={15} className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all duration-300" dir="ltr"/>
                </div>
                <button
                  onClick={handleConfirmBooking}
                  disabled={!isUserInfoValid}
                  className="w-full mt-6 bg-brand-gold text-brand-dark font-sans font-semibold py-3 px-10 rounded-full text-lg 
                             transition-all duration-300 ease-in-out
                             hover:bg-brand-gold-light hover:shadow-glow-gold-md 
                             disabled:bg-gray-400/50 disabled:text-white/50 disabled:cursor-not-allowed disabled:shadow-none"
                >
                  تأكيد الحجز عبر واتساب
                </button>
              </div>
            );
      default:
        return null;
    }
  };

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      onClick={onClose}
    >
      <div className="fixed inset-0 bg-black/70 backdrop-blur-md" />
      <div
        className={`relative bg-white/30 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl w-full max-w-md p-8 transform transition-all duration-300 ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 end-4 text-white/70 hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <div className="flex items-center justify-center gap-3 mb-6 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <h2 className="font-serif text-3xl">مستشار البشرة الذكي</h2>
        </div>
        
        <div className="min-h-[220px]">
            {renderStep()}
        </div>

        {step !== 'skinType' && (
             <button onClick={resetFlow} className="w-full text-center text-sm text-white/60 hover:text-white mt-4">البدء من جديد</button>
        )}
      </div>
    </div>
  );
};

export default AIAdvisor;
