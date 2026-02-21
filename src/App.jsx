import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  Building2, 
  Pill, 
  MessageCircle, 
  GraduationCap,
  FileText,
  BrainCircuit,
  ShieldCheck,
  Bell,
  Wallet,
  CheckCircle2,
  Book,
  Briefcase,
  Search,
  Languages,
  User,
  Mail,
  Lock,
  X,
  UploadCloud,
  LogIn,
  PenTool,
  MonitorPlay,
  Layout,
  Layers,
  Monitor,
  Sun,
  Moon,
  Check,
  LogOut,
  Trash2,
  Settings,
  Users,
  ClipboardList,
  Eye,
  Phone,
  Copyright,
  ShieldAlert,
  FileCheck,
  Terminal,
  Presentation,
  CheckSquare,
  Globe,
  Plus
} from 'lucide-react';

// Company Basic Info
const COMPANY_INFO = {
  name: "Advanced Education Academy",
  englishShort: "AEA",
  founder: "هارون عبد السلام العيد", // تم تغيير المسمى من المدير العام للمؤسس
  founderEnglish: "Founder: Haroon Abdulsalam Al-Eid", // الترجمة الإنجليزية المطلوبة
  adminEmail: "admin@aea.com",
  location: "درعا / انخل",
  whatsapp: "963938836436",
  established: "2026", // تحديث عام التأسيس
  establishedEnglish: "Established in 2026" // الترجمة الإنجليزية المطلوبة
};

// Custom Graduate Icon (Logo)
const GraduateIcon = ({ size = 24, color = "currentColor", className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M22 10L12 5L2 10L12 15L22 10Z" />
    <path d="M6 12V17C6 17 8 19 12 19C16 19 18 17 18 17V12" />
    <path d="M22 10V15" />
    <circle cx="12" cy="15" r="2" />
    <path d="M7 21C7 21 8 18 12 18C16 18 17 21 17 21" />
  </svg>
);

// Categories and Services Data
const CATEGORIES = [
  {
    id: 'it',
    title: 'قسم المعلوماتية',
    icon: <Terminal size={16} />,
    theme: "from-cyan-600/20 to-transparent",
    accent: "#0891b2",
    services: [
      { title: "إعداد مشاريع تخرج 1", icon: <Layers size={20} />, desc: "تخطيط وبناء المرحلة الأولى من مشاريع التخرج." },
      { title: "كتابة حلقات بحث أكاديمية", icon: <Search size={20} />, desc: "إعداد أبحاث تخصصية بمنهجية علمية." },
      { title: "تنسيق مشاريع التخرج", icon: <Layout size={20} />, desc: "تنسيق القوالب والتقارير النهائية للمشاريع." },
      { title: "إعداد عروض تقديمية للمشاريع", icon: <Presentation size={20} />, desc: "تصميم PowerPoint احترافي لمناقشة التخرج." },
      { title: "تدقيق لغوي للأبحاث", icon: <Languages size={20} />, desc: "مراجعة دقيقة لغوياً ونحوياً للأوراق البحثية." },
      { title: "تحويل المواد التقليدية إلى مؤتمت", icon: <CheckSquare size={20} />, desc: "رقمنة المناهج وتحويلها إلى أنظمة أسئلة مؤتمتة." },
    ]
  },
  {
    id: 'engineering',
    title: 'قسم الاتصالات',
    icon: <Cpu size={16} />,
    theme: "from-blue-600/20 to-transparent",
    accent: "#3b82f6",
    services: [
      { title: "حل الوظائف الجامعية", icon: <Book size={20} />, desc: "حل كافة الوظائف لجميع المتطلبات الجامعية." },
      { title: "مشاريع تخرج هندسية", icon: <GraduateIcon size={20} />, desc: "إعداد وكتابة المشاريع بأسلوب احترافي." },
      { title: "برمجة MATLAB", icon: <BrainCircuit size={20} />, desc: "خوارزميات المحاكاة والمعالجة الرقمية." },
      { title: "حلقات بحث جامعية", icon: <FileText size={20} />, desc: "تنسيق الأبحاث بأسلوب أكاديمي معتمد." },
    ]
  },
  {
    id: 'administration',
    title: 'قسم الإدارة',
    icon: <Briefcase size={16} />,
    theme: "from-purple-600/20 to-transparent",
    accent: "#a855f7",
    services: [
      { title: "كتابة الوظائف", icon: <PenTool size={20} />, desc: "كتابة وحل الوظائف الإدارية بدقة عالية." },
      { title: "كتابة حلقات البحث", icon: <Search size={20} />, desc: "إعداد أبحاث إدارية وأكاديمية متكاملة." },
      { title: "إعداد مشاريع التخرج", icon: <GraduateIcon size={20} />, desc: "مساعدة شاملة في بحوث ومشاريع التخرج الإدارية." },
      { title: "التدقيق اللغوي", icon: <Languages size={20} />, desc: "مراجعة نحوية ولغوية دقيقة لجميع النصوص." },
    ]
  },
  {
    id: 'architecture',
    title: 'قسم العمارة',
    icon: <Building2 size={16} />,
    theme: "from-orange-600/20 to-transparent",
    accent: "#f97316",
    services: [
      { title: "استلام المشروع من الصفر", icon: <Layers size={20} />, desc: "تخطيط وبناء المشروع من الفكرة حتى النهاية." },
      { title: "تصليح مشاريع وإعادة هيكلة", icon: <Layout size={20} />, desc: "تطوير وتحسين المشاريع القائمة وتصحيحها." },
      { title: "مشاريع تخرج معمارية", icon: <GraduateIcon size={20} />, desc: "استلام كامل من الفكرة حتى التسليم." },
      { title: "تصميم وديكور داخلي", icon: <PenTool size={20} />, desc: "إعداد مشاريع تصميم بلمسات عصرية." },
      { title: "إظهار معماري (Render)", icon: <MonitorPlay size={20} />, desc: "لقطات واقعية عالية الجودة." },
    ]
  },
  {
    id: 'pharmacy',
    title: 'قسم الصيدلة',
    icon: <Pill size={16} />,
    theme: "from-emerald-600/20 to-transparent",
    accent: "#10b981",
    services: [
      { title: "كتابة الوظائف", icon: <Book size={20} />, desc: "حل وظائف كلية الصيدلة والمواد العلمية." },
      { title: "تنسيق الأبحاث (بدون حاسب)", icon: <Monitor size={20} />, desc: "نخدمك في تنسيق بحثك إذا كنت لا تملك جهازاً." },
      { title: "أبحاث صيدلانية", icon: <ShieldCheck size={20} />, desc: "إعداد الأبحاث والتقارير العلمية." },
      { title: "تلخيص محاضرات", icon: <FileText size={20} />, desc: "تحويل المحاضرات إلى ملخصات مركزة." },
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('it');
  const [logoColorIndex, setLogoColorIndex] = useState(0);
  const [showAuthModal, setShowAuthModal] = useState(true); 
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const [userData, setUserData] = useState({ name: "", major: "", phone: "" });
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [serviceDetails, setServiceDetails] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);
  const [language, setLanguage] = useState('ar'); 
  
  const [paymentProof, setPaymentProof] = useState(null);
  const [paymentData, setPaymentData] = useState({ name: "", phone: "", major: "" });
  const [allPayments, setAllPayments] = useState([]);
  const [showSuccessMsg, setShowSuccessMsg] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const fileInputRef = useRef(null);
  const colors = ['#0891b2', '#3b82f6', '#a855f7', '#f97316', '#10b981'];
  const currentColor = colors[logoColorIndex];
  const currentCategory = CATEGORIES.find(c => c.id === activeTab) || CATEGORIES[0];

  useEffect(() => {
    const interval = setInterval(() => {
      setLogoColorIndex((prev) => (prev + 1) % colors.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [colors.length]);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!userData.name || !userData.major || !userData.phone) {
        alert(language === 'ar' ? "يرجى تعبئة جميع الحقول" : "Please fill all fields");
        return;
    }
    setIsLoggedIn(true);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData({ name: "", major: "", phone: "" });
    setIsAdminView(false);
    setShowAuthModal(true);
    setShowSettingsDropdown(false);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const handleDeleteAccount = () => {
    const confirmMsg = language === 'ar' ? "هل أنت متأكد؟ لا يمكن التراجع عن هذا الإجراء." : "Are you sure? This action cannot be undone.";
    if (window.confirm(confirmMsg)) {
      handleLogout();
    }
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const handleServiceSubmit = () => {
    if (!serviceDetails.trim()) {
        alert(language === 'ar' ? "يرجى كتابة تفاصيل الخدمة" : "Please enter service details");
        return;
    }
    const myNumber = COMPANY_INFO.whatsapp;
    const message = `*طلب خدمة جديد*\n` +
                    `--------------------------\n` +
                    `*الاسم:* ${userData.name}\n` +
                    `*التخصص:* ${userData.major}\n` +
                    `*رقم الطالب:* ${userData.phone}\n` +
                    `--------------------------\n` +
                    `*الخدمة المطلوبة:* ${selectedService}\n` +
                    `*التفاصيل:*\n${serviceDetails}`;
    const whatsappUrl = `https://wa.me/${myNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setShowServiceModal(false);
    setServiceDetails("");
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPaymentProof(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const submitPayment = () => {
    if (!paymentData.name || !paymentData.phone || !paymentProof) {
        alert(language === 'ar' ? "يرجى إكمال كافة البيانات ورفع صورة الإيصال" : "Please complete all fields and upload the receipt image");
        return;
    }
    
    const newEntry = {
        id: Date.now(),
        ...paymentData,
        image: paymentProof,
        date: new Date().toLocaleString(language === 'ar' ? 'ar-SA' : 'en-US'),
        status: 'pending'
    };
    
    setAllPayments([newEntry, ...allPayments]);
    setShowSuccessMsg(true);
    setPaymentProof(null);
    setPaymentData({ name: "", phone: "", major: "" });
    setShowPaymentModal(false);
    
    setTimeout(() => setShowSuccessMsg(false), 4000);
  };

  return (
    <div className={`min-h-screen font-['Cairo'] transition-colors duration-500 overflow-x-hidden selection:bg-blue-500/30 select-none ${language === 'ar' ? 'text-right' : 'text-left'} ${darkMode ? 'bg-[#05070A] text-slate-200' : 'bg-slate-50 text-slate-900'}`} dir={language === 'ar' ? "rtl" : "ltr"}>
      
      {/* Floating Success Message */}
      <AnimatePresence>
        {showSuccessMsg && (
          <motion.div 
            initial={{ y: -50, opacity: 0 }} animate={{ y: 20, opacity: 1 }} exit={{ y: -50, opacity: 0 }}
            className="fixed top-0 left-1/2 -translate-x-1/2 z-[200] bg-emerald-500 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 font-bold text-sm"
          >
            <CheckCircle2 size={18} />
            {language === 'ar' ? 'تم إرسال إثبات الدفع للمسؤول بنجاح!' : 'Payment proof sent to admin successfully!'}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auth Modal */}
      <AnimatePresence>
        {showAuthModal && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.8, opacity: 0 }}
              className={`relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] border border-white/20 backdrop-blur-3xl flex flex-col md:flex-row shadow-2xl ${darkMode ? 'bg-slate-900/40' : 'bg-white/80 border-slate-200'}`}
            >
              <div className={`hidden md:flex md:w-2/5 p-10 flex-col justify-between border-l relative overflow-hidden ${darkMode ? 'bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-white/10' : 'bg-slate-100 border-slate-200'}`}>
                <div className="relative z-10 space-y-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-xl ${darkMode ? 'bg-white/10 border-white/20' : 'bg-white border-slate-200'}`}>
                    <GraduateIcon size={24} className={darkMode ? 'text-white' : 'text-blue-600'} />
                  </div>
                  <h3 className={`text-xl font-bold leading-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {language === 'ar' ? 'مرحباً بك في أكاديميتنا' : 'Welcome to our Academy'}
                  </h3>
                  <p className={`text-[11px] font-medium leading-relaxed ${darkMode ? 'text-white/50' : 'text-slate-500'}`}>
                    {language === 'ar' ? 'يرجى إدخال بياناتك للمتابعة وطلب الخدمات مباشرة.' : 'Please enter your details to continue and request services.'}
                  </p>
                </div>
                <p className={`relative z-10 text-[10px] font-bold uppercase tracking-widest ${darkMode ? 'text-white/40' : 'text-slate-400'}`}>{COMPANY_INFO.englishShort} ACADEMY</p>
              </div>

              <form onSubmit={handleAuthSubmit} className="flex-1 p-8 md:p-10 flex flex-col justify-center">
                <div className="mb-8 text-center md:text-start">
                    <h2 className={`text-2xl font-black mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                        {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
                    </h2>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        {language === 'ar' ? 'أدخل بياناتك الثلاثة للتواصل المباشر' : 'Enter your 3 fields for direct contact'}
                    </p>
                </div>

                <div className="space-y-4">
                  <div className="group relative">
                    <User className={`absolute ${language === 'ar' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors`} size={18} />
                    <input 
                        required 
                        type="text" 
                        value={userData.name}
                        onChange={(e) => setUserData({...userData, name: e.target.value})}
                        placeholder={language === 'ar' ? "الاسم الثلاثي الكامل" : "Full Name"} 
                        className={`w-full border rounded-xl py-4 ${language === 'ar' ? 'pr-12 pl-4' : 'pl-12 pr-4'} text-sm outline-none transition-all placeholder:text-slate-600 font-bold ${darkMode ? 'bg-black/40 border-white/10 text-white focus:border-blue-500/50' : 'bg-white border-slate-200 text-slate-900 focus:border-blue-600'}`} 
                    />
                  </div>
                  <div className="group relative">
                    <GraduationCap className={`absolute ${language === 'ar' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors`} size={18} />
                    <input 
                        required 
                        type="text" 
                        value={userData.major}
                        onChange={(e) => setUserData({...userData, major: e.target.value})}
                        placeholder={language === 'ar' ? "التخصص الجامعي" : "University Major"} 
                        className={`w-full border rounded-xl py-4 ${language === 'ar' ? 'pr-12 pl-4' : 'pl-12 pr-4'} text-sm outline-none transition-all placeholder:text-slate-600 font-bold ${darkMode ? 'bg-black/40 border-white/10 text-white focus:border-blue-500/50' : 'bg-white border-slate-200 text-slate-900 focus:border-blue-600'}`} 
                    />
                  </div>
                  <div className="group relative">
                    <Phone className={`absolute ${language === 'ar' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors`} size={18} />
                    <input 
                        required 
                        type="tel" 
                        value={userData.phone}
                        onChange={(e) => setUserData({...userData, phone: e.target.value})}
                        placeholder={language === 'ar' ? "رقم الواتساب الخاص بك" : "WhatsApp Number"} 
                        className={`w-full border rounded-xl py-4 ${language === 'ar' ? 'pr-12 pl-4' : 'pl-12 pr-4'} text-sm outline-none transition-all placeholder:text-slate-600 font-bold ${darkMode ? 'bg-black/40 border-white/10 text-white focus:border-blue-500/50' : 'bg-white border-slate-200 text-slate-900 focus:border-blue-600'}`} 
                    />
                  </div>

                  <button type="submit" className={`w-full mt-4 py-4 rounded-xl font-black text-xs shadow-lg active:scale-95 transition-all ${darkMode ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-600/20' : 'bg-blue-600 text-white shadow-blue-600/30'}`}>
                    {language === 'ar' ? 'دخول إلى النظام' : 'Enter System'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`w-full max-w-lg rounded-[2.5rem] border p-8 shadow-2xl relative ${darkMode ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'}`}
            >
              <button onClick={() => setShowPaymentModal(false)} className="absolute top-6 left-6 text-slate-500 hover:text-red-500 transition-colors">
                <X size={24} />
              </button>
              
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-500/10 rounded-3xl flex items-center justify-center mx-auto mb-4 text-blue-500">
                  <Wallet size={32} />
                </div>
                <h3 className="text-xl font-black">{language === 'ar' ? 'تقديم إثبات الدفع' : 'Submit Payment Proof'}</h3>
                <p className="text-xs text-slate-500 mt-1">{language === 'ar' ? 'يرجى إرفاق صورة الإيصال ليتم تفعيل الخدمة' : 'Please attach receipt image to activate service'}</p>
              </div>

              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder={language === 'ar' ? "اسم الطالب الكامل" : "Student Full Name"} 
                  value={paymentData.name}
                  onChange={e => setPaymentData({...paymentData, name: e.target.value})}
                  className={`w-full border rounded-xl py-3 px-4 text-sm font-bold outline-none ${darkMode ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200'}`}
                />
                <input 
                  type="text" 
                  placeholder={language === 'ar' ? "رقم الجوال (واتساب)" : "WhatsApp Number"} 
                  value={paymentData.phone}
                  onChange={e => setPaymentData({...paymentData, phone: e.target.value})}
                  className={`w-full border rounded-xl py-3 px-4 text-sm font-bold outline-none ${darkMode ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200'}`}
                />
                <select 
                  value={paymentData.major}
                  onChange={e => setPaymentData({...paymentData, major: e.target.value})}
                  className={`w-full border rounded-xl py-3 px-4 text-sm font-bold outline-none ${darkMode ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200'}`}
                >
                  <option value="">{language === 'ar' ? 'اختر القسم' : 'Select Major'}</option>
                  {CATEGORIES.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                </select>

                <div 
                  onClick={() => fileInputRef.current.click()}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all hover:bg-blue-500/5 ${paymentProof ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-white/10'}`}
                >
                  <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                  {paymentProof ? (
                    <div className="flex flex-col items-center gap-2">
                      <CheckCircle2 size={32} className="text-emerald-500" />
                      <span className="text-[10px] font-black text-emerald-500 uppercase">Image Captured</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <UploadCloud size={32} className="text-blue-500" />
                      <span className="text-[10px] font-black text-slate-500 uppercase">{language === 'ar' ? 'رفع صورة الإيصال' : 'Upload Receipt'}</span>
                    </div>
                  )}
                </div>

                <button onClick={submitPayment} className="w-full py-4 rounded-2xl bg-blue-600 text-white font-black text-xs shadow-xl shadow-blue-600/30 hover:scale-[1.02] active:scale-95 transition-all">
                  {language === 'ar' ? 'إرسال للمراجعة' : 'Send for Review'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Service Request Modal */}
      <AnimatePresence>
        {showServiceModal && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[115] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`w-full max-w-lg rounded-[2rem] border p-8 shadow-2xl relative ${darkMode ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'}`}
            >
              <button onClick={() => setShowServiceModal(false)} className="absolute top-6 left-6 text-slate-500 hover:text-red-500 transition-colors">
                <X size={24} />
              </button>
              
              <div className="mb-6">
                <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center mb-4 text-green-500">
                  <MessageCircle size={24} />
                </div>
                <h3 className="text-xl font-black">{language === 'ar' ? 'إرسال تفاصيل الخدمة' : 'Send Service Details'}</h3>
                <p className="text-sm font-bold text-blue-500 mt-1">{selectedService}</p>
                <p className="text-xs text-slate-500 mt-2">
                   {language === 'ar' 
                     ? 'سيتم إرسال اسمك، تخصصك، ورقمك تلقائياً مع هذه التفاصيل عبر واتساب.' 
                     : 'Your name, major, and phone will be sent automatically along with these details via WhatsApp.'}
                </p>
              </div>

              <div className="space-y-4">
                <textarea 
                  rows="4"
                  placeholder={language === 'ar' ? "اكتب تفاصيل أو متطلبات الخدمة هنا بوضوح..." : "Write service details or requirements clearly here..."} 
                  value={serviceDetails}
                  onChange={e => setServiceDetails(e.target.value)}
                  className={`w-full border rounded-xl py-3 px-4 text-sm font-bold outline-none resize-none ${darkMode ? 'bg-black/40 border-white/10 text-white focus:border-green-500/50' : 'bg-slate-50 border-slate-200 focus:border-green-500'}`}
                ></textarea>

                <button onClick={handleServiceSubmit} className="w-full py-4 rounded-2xl bg-[#25D366] text-white font-black text-xs flex items-center justify-center gap-2 shadow-xl shadow-green-500/30 hover:scale-[1.02] active:scale-95 transition-all">
                  <MessageCircle size={18} />
                  {language === 'ar' ? 'تأكيد وإرسال عبر واتساب' : 'Confirm & Send via WhatsApp'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className={showAuthModal ? 'blur-md grayscale pointer-events-none' : ''}>
        
        {/* Navbar */}
        <nav className="fixed top-0 inset-x-0 z-50 h-16 backdrop-blur-lg border-b border-white/5 flex items-center px-6 justify-between">
            <motion.div 
              animate={{ boxShadow: [`0 0 0px ${currentColor}`, `0 0 20px ${currentColor}`, `0 0 0px ${currentColor}`] }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`px-3 h-10 rounded-xl border-2 flex items-center justify-center backdrop-blur-md transition-all duration-1000 ${darkMode ? 'bg-slate-900/90 border-white/5' : 'bg-white/90 border-slate-200'}`}
              style={{ borderColor: `${currentColor}40` }}
            >
              <div className="flex items-center gap-2">
                <GraduateIcon size={18} color={currentColor} />
                <span className="text-[10px] font-black tracking-tighter" style={{ color: currentColor }}>
                  {COMPANY_INFO.englishShort}
                </span>
              </div>
            </motion.div>

            <div className="flex gap-3">
              <button onClick={toggleLanguage} className={`px-3 h-10 rounded-xl border flex items-center gap-2 text-[10px] font-black transition-all ${darkMode ? 'bg-white/5 border-white/10 text-blue-400' : 'bg-slate-200 border-slate-300 text-blue-700'}`}>
                <Globe size={14} />
                {language === 'ar' ? 'English' : 'عربي'}
              </button>

              <button onClick={toggleDarkMode} className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${darkMode ? 'bg-white/5 border-white/10 text-yellow-400' : 'bg-slate-200 border-slate-300 text-slate-700'}`}>
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              
              <div className="relative">
                <button onClick={() => setShowSettingsDropdown(!showSettingsDropdown)} className={`px-4 h-10 rounded-xl border flex items-center gap-2 text-[11px] font-bold transition-all ${darkMode ? 'bg-white/10 border-white/10 text-white' : 'bg-slate-200 border-slate-300 text-slate-800'}`}>
                   <Settings size={14} />
                   {language === 'ar' ? 'الإعدادات' : 'Settings'}
                </button>
                <AnimatePresence>
                  {showSettingsDropdown && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                      className={`absolute ${language === 'ar' ? 'right-0' : 'left-0'} mt-2 w-48 rounded-2xl border shadow-2xl z-50 overflow-hidden backdrop-blur-xl ${darkMode ? 'bg-slate-900/90 border-white/10' : 'bg-white/90 border-slate-200'}`}
                    >
                      <button onClick={() => { setIsAdminView(!isAdminView); setShowSettingsDropdown(false); }} className={`w-full px-4 py-3 flex items-center gap-3 text-[11px] font-bold transition-colors ${darkMode ? 'hover:bg-white/5 text-blue-400' : 'hover:bg-blue-50 text-blue-600'}`}>
                        <ShieldCheck size={14} />
                        {isAdminView ? (language === 'ar' ? "واجهة المستخدم" : "User View") : (language === 'ar' ? "لوحة الإدارة" : "Admin Dashboard")}
                      </button>
                      <button onClick={handleLogout} className={`w-full px-4 py-3 flex items-center gap-3 text-[11px] font-bold transition-colors ${darkMode ? 'hover:bg-white/5 text-white' : 'hover:bg-slate-100 text-slate-800'}`}>
                        <LogOut size={14} className="text-orange-500" />
                        {language === 'ar' ? 'تسجيل الخروج' : 'Log Out'}
                      </button>
                      <div className="h-[1px] bg-white/10 w-full" />
                      <button onClick={handleDeleteAccount} className={`w-full px-4 py-3 flex items-center gap-3 text-[11px] font-bold text-red-400 hover:bg-red-500/10`}>
                        <Trash2 size={14} />
                        {language === 'ar' ? 'حذف الحساب' : 'Delete Account'}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
        </nav>

        {isAdminView ? (
          /* Admin Dashboard */
          <section className="pt-24 pb-12 px-6 min-h-screen">
            <div className="max-w-5xl mx-auto">
              <div className={`mb-8 p-6 rounded-3xl border flex items-center justify-between overflow-hidden relative ${darkMode ? 'bg-slate-900/40 border-white/5' : 'bg-white border-slate-200'}`}>
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                    <ShieldCheck size={28} />
                  </div>
                  <div>
                    <h2 className="text-lg font-black tracking-tight">{language === 'ar' ? 'لوحة تحكم النظام' : 'System Control Panel'}</h2>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{COMPANY_INFO.englishShort} MANAGEMENT</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h1 className="text-2xl font-black mb-1 flex items-center gap-3">
                    <ClipboardList className="text-blue-500" />
                    {language === 'ar' ? 'طلبات الدفع' : 'Payment Requests'}
                  </h1>
                  <p className="text-xs text-slate-500 font-bold">{language === 'ar' ? 'مراجعة إيصالات الدفع المرسلة من الطلاب' : 'Review incoming payment proofs from students'}</p>
                </div>
                <div className={`px-6 py-4 rounded-2xl border ${darkMode ? 'bg-blue-500/10 border-blue-500/20' : 'bg-blue border-blue-200'}`}>
                  <div className="text-[10px] uppercase font-black text-blue-500 mb-1">{language === 'ar' ? 'إجمالي الطلبات' : 'Total Requests'}</div>
                  <div className="text-2xl font-black">{allPayments.length}</div>
                </div>
              </div>

              {allPayments.length === 0 ? (
                <div className={`p-20 rounded-[3rem] border-2 border-dashed flex flex-col items-center justify-center text-center ${darkMode ? 'border-white/5 bg-white/5' : 'border-slate-200 bg-slate-100'}`}>
                    <div className="w-16 h-16 rounded-full bg-slate-500/10 flex items-center justify-center mb-4">
                      <Users size={32} className="text-slate-500" />
                    </div>
                    <h2 className="text-lg font-bold mb-2">{language === 'ar' ? 'لا توجد طلبات دفع حالياً' : 'No payment requests yet'}</h2>
                    <p className="text-xs text-slate-500">{language === 'ar' ? 'ستظهر هنا طلبات الطلاب فور إرسالها' : 'Student submissions will appear here automatically'}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {allPayments.map(payment => (
                    <motion.div 
                      layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                      key={payment.id} 
                      className={`rounded-[2rem] border overflow-hidden flex flex-col transition-all hover:shadow-2xl ${darkMode ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200 shadow-xl'}`}
                    >
                      <div className="relative h-48 group">
                         <img src={payment.image} alt="Proof" className="w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <a href={payment.image} target="_blank" rel="noreferrer" className="bg-white text-black px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2">
                               <Eye size={14} /> {language === 'ar' ? 'عرض الصورة' : 'View Image'}
                            </a>
                         </div>
                         <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-[9px] font-black shadow-lg">NEW</div>
                      </div>
                      <div className="p-6 space-y-4">
                         <div className="flex items-start gap-4">
                           <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${darkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                              <User size={18} />
                           </div>
                           <div className="flex-1 min-w-0">
                              <h4 className="font-black text-sm truncate">{payment.name}</h4>
                              <p className="text-[10px] text-slate-500 font-bold">{payment.date}</p>
                           </div>
                         </div>

                         <div className={`grid grid-cols-2 gap-2 p-3 rounded-2xl ${darkMode ? 'bg-black/40' : 'bg-slate-50'}`}>
                            <div className="space-y-1">
                               <div className="text-[9px] font-black text-slate-500 flex items-center gap-1"><Phone size={10} /> {language === 'ar' ? 'الجوال' : 'Phone'}</div>
                               <div className="text-[11px] font-bold">{payment.phone}</div>
                            </div>
                            <div className="space-y-1">
                               <div className="text-[9px] font-black text-slate-500 flex items-center gap-1"><GraduationCap size={10} /> {language === 'ar' ? 'التخصص' : 'Major'}</div>
                               <div className="text-[11px] font-bold">{payment.major || "N/A"}</div>
                            </div>
                         </div>

                         <div className="flex gap-2">
                           <a href={`https://wa.me/${payment.phone.replace(/\s/g, '')}`} target="_blank" rel="noreferrer" className="flex-1 bg-[#25D366] text-white py-3 rounded-xl flex items-center justify-center gap-2 font-black text-[10px] shadow-lg shadow-green-500/20">
                             WhatsApp
                           </a>
                           <button onClick={() => setAllPayments(allPayments.filter(p => p.id !== payment.id))} className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all">
                             <Trash2 size={16} />
                           </button>
                         </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </section>
        ) : (
          /* Student Interface */
          <>
            <section className="relative h-screen flex flex-col p-6 overflow-hidden pt-12">
              <div className="absolute inset-0 z-0 transition-colors duration-1000" style={{ backgroundColor: `${currentColor}05` }}>
                <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-b from-transparent via-[#05070A] to-[#05070A]' : 'bg-gradient-to-b from-transparent via-slate-50 to-slate-50'}`} />
              </div>

              <div className="flex-grow flex flex-col items-center justify-center relative z-10 pt-16">
                <div className="relative mb-12">
                  <div className="absolute inset-0 blur-[80px] opacity-40 transition-colors duration-1000" style={{ backgroundColor: currentColor }} />
                  <div className="relative w-40 h-40 flex items-center justify-center">
                      {[...Array(3)].map((_, i) => (
                          <motion.div
                              key={i}
                              className="absolute inset-0 border-2 rounded-[3rem]"
                              style={{ borderColor: `${currentColor}${i === 0 ? '80' : i === 1 ? '40' : '20'}` }}
                              animate={{ 
                                  scale: [1, 1.1 + (i * 0.1), 1],
                                  rotate: i % 2 === 0 ? [0, 90, 0] : [0, -90, 0],
                                  borderRadius: ["30%", "50%", "30%"]
                              }}
                              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                          />
                      ))}
                      <div className={`relative z-10 p-6 rounded-full backdrop-blur-sm border ${darkMode ? 'bg-slate-950/50 border-white/10' : 'bg-white/80 border-slate-200'}`}>
                          <GraduateIcon size={64} color={currentColor} className="transition-colors duration-1000" />
                      </div>
                  </div>
                </div>

                <div className="text-center">
                  <h1 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{COMPANY_INFO.name}</h1>
                  <p className={`text-[11px] font-bold opacity-80 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {language === 'ar' ? 'خبراء النخبة في خدمتكم الأكاديمية' : 'Elite experts in your academic service'}
                  </p>
                  
                  <div className="mt-8 flex gap-4 justify-center">
                    <button onClick={() => setShowPaymentModal(true)} className="px-8 py-3 rounded-2xl bg-blue-600 text-white font-black text-xs flex items-center gap-2 shadow-xl shadow-blue-600/30">
                        <Wallet size={16} />
                        {language === 'ar' ? 'تفعيل خدمة / دفع' : 'Activate Service / Pay'}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Services Display Section */}
            <section id="services-section" className={`relative py-12 px-4 transition-colors duration-700 bg-gradient-to-b ${currentCategory.theme} ${darkMode ? '' : 'from-slate-100'}`}>
              <div className="max-w-xl mx-auto">
                <div className="flex justify-between gap-1.5 mb-8 overflow-x-auto no-scrollbar pb-2">
                  {CATEGORIES.map(cat => (
                    <button 
                      key={cat.id} onClick={() => setActiveTab(cat.id)} 
                      className={`flex-1 flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl font-bold text-[10px] transition-all min-w-[80px] border ${activeTab === cat.id ? (darkMode ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)] scale-105 border-white' : 'bg-blue-600 text-white shadow-xl scale-105 border-blue-600') : (darkMode ? 'bg-slate-900/40 text-white/40 border-white/5' : 'bg-slate-200 text-slate-500 border-slate-300')}`}
                    >
                      <div className={`transition-colors duration-300`} style={{ color: activeTab === cat.id ? (darkMode ? cat.accent : 'white') : '' }}>{cat.icon}</div>
                      <span className="whitespace-nowrap">{language === 'ar' ? cat.title.split(' ')[1] : cat.id.toUpperCase()}</span>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <h2 className="text-sm font-black mb-2 flex items-center gap-2">
                    <CheckSquare size={16} className="text-blue-500" />
                    {language === 'ar' ? `خدمات ${currentCategory.title}` : `${currentCategory.id.toUpperCase()} Services`}
                  </h2>
                  {currentCategory.services.map((s, idx) => (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} key={idx} className={`group backdrop-blur-md p-5 rounded-2xl border flex flex-col gap-4 transition-all ${darkMode ? 'bg-slate-900/40 border-white/5 shadow-none' : 'bg-white border-slate-200 shadow-sm'}`}>
                      <div className="flex items-center gap-4 w-full">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${darkMode ? 'bg-white/5 text-white' : 'bg-slate-100'}`} style={{ color: currentCategory.accent }}>{s.icon}</div>
                        <div className="flex-grow">
                          <h3 className={`text-sm font-black mb-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>{s.title}</h3>
                          <p className={`text-[11px] font-medium ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>{s.desc}</p>
                        </div>
                      </div>
                      <motion.button 
                        whileHover={{ scale: 1.01 }} 
                        whileTap={{ scale: 0.98 }} 
                        onClick={() => { setSelectedService(s.title); setShowServiceModal(true); }}
                        className="w-full py-3 rounded-xl flex items-center justify-center gap-2 font-black text-[11px] transition-all relative overflow-hidden group/btn" 
                        style={{ backgroundColor: `${currentCategory.accent}10`, border: `1.5px solid ${currentCategory.accent}40`, color: currentCategory.accent }}
                      >
                         <MessageCircle size={14} />
                         {language === 'ar' ? 'اطلب الآن عبر واتساب' : 'Order via WhatsApp'}
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Footer */}
        <footer className={`py-12 border-t mt-12 ${darkMode ? 'bg-black/40 border-white/5' : 'bg-slate-100 border-slate-200'}`}>
            <div className="max-w-xl mx-auto px-6 text-center space-y-6">
                <div className="flex flex-col items-center gap-3">
                  <GraduateIcon size={32} color={currentColor} />
                  <h2 className="text-xl font-black">{COMPANY_INFO.name}</h2>
                  <p className="text-[11px] text-slate-500 font-bold max-w-xs">{language === 'ar' ? 'مؤسسة رائدة في مجال الخدمات الطلابية والأكاديمية، تهدف للتميز والاحترافية.' : 'Leading institution in student and academic services.'}</p>
                </div>
                
                <div className="flex justify-center gap-4 py-4">
                   <div className="flex flex-col items-center gap-1">
                      <span className="text-[10px] text-slate-500 uppercase font-black">{language === 'ar' ? 'المؤسس' : 'Founder'}</span>
                      <span className="text-xs font-bold">{language === 'ar' ? COMPANY_INFO.founder : COMPANY_INFO.founderEnglish}</span>
                   </div>
                   <div className="w-[1px] bg-white/10" />
                   <div className="flex flex-col items-center gap-1">
                      <span className="text-[10px] text-slate-500 uppercase font-black">{language === 'ar' ? 'تأسس عام 2026' : 'Established in 2026'}</span>
                      <span className="text-xs font-bold">{COMPANY_INFO.established}</span>
                   </div>
                </div>

                <div className="pt-6 text-[9px] text-slate-500 font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 opacity-50">
                    <Copyright size={10} />
                    {new Date().getFullYear()} {COMPANY_INFO.englishShort} Academy All Rights Reserved
                </div>
            </div>
        </footer>
      </main>
    </div>
  );
}
