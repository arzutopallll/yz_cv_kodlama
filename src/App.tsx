/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Linkedin, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  User, 
  Phone,
  ExternalLink,
  ChevronRight,
  Instagram,
  Twitter,
  Sun,
  Moon,
  Languages
} from "lucide-react";
import { useState, useEffect } from "react";

type Language = "tr" | "en";
type Theme = "light" | "dark";

const translations = {
  tr: {
    nav: {
      home: "Ana Sayfa",
      about: "Hakkımda",
      experience: "Deneyim",
      education: "Eğitim",
      contact: "İletişim",
    },
    hero: {
      tag: "Yeni Medya & İletişim",
      title: "Arzu",
      surname: "Topal",
      description: "Dijital medya dünyasında hikaye anlatıcılığı ve sosyal medya yönetimi üzerine odaklanan, Üsküdar Üniversitesi öğrencisi ve medya profesyoneli adayı.",
      cta_contact: "İletişime Geç",
      cta_experience: "Deneyimler",
    },
    about: {
      title: "Hakkımda",
      p1: "Merhaba! Ben Arzu Topal. Üsküdar Üniversitesi'nde Yeni Medya ve İletişim bölümü 3. sınıf öğrencisiyim. Medya dünyasının dinamizmine olan tutkum, beni dijital içerik üretimi ve sosyal medya yönetimi alanlarında uzmanlaşmaya yöneltti.",
      p2: "Teorik eğitimimi pratik deneyimlerle harmanlayarak, markaların dijital kimliklerini güçlendirmek ve hedef kitleleriyle anlamlı bağlar kurmalarını sağlamak için çalışıyorum. Şu anda Turkuvaz Medya bünyesinde stajyer olarak dijital medya süreçlerine katkı sağlıyorum.",
      expertise: "Uzmanlık Alanları",
      skills: "Yetenekler",
      expertise_list: ["Sosyal Medya Yönetimi", "Dijital İçerik Stratejisi", "Reklamcılık & Pazarlama", "Kurumsal İletişim"],
    },
    experience: {
      title: "Deneyim",
      turkuvaz: {
        date: "Eylül 2025 - Günümüz",
        company: "Turkuvaz Medya",
        role: "Stajyer - Dijital Medya & Sosyal Medya Yönetimi",
        desc: "Turkuvaz Medya bünyesinde dijital medya departmanında sosyal medya hesaplarının yönetimi, içerik planlama ve topluluk yönetimi süreçlerinde aktif rol alıyorum.",
      },
      emira: {
        date: "Haziran 2025 - Ağustos 2025",
        company: "Emira Reklamcılık",
        role: "Reklam Yazarı & Sosyal Medya Asistanı",
        desc: "Yaz dönemi boyunca reklam kampanyalarının metin yazarlığı ve sosyal medya içeriklerinin görsel/metinsel hazırlık süreçlerinde deneyim kazandım.",
      },
    },
    education: {
      title: "Eğitim",
      university: "Üsküdar Üniversitesi",
      date: "2023 - 2027 (Beklenen)",
      degree: "Yeni Medya ve İletişim (Lisans)",
      desc: "3. sınıf öğrencisi olarak dijital iletişim, medya etiği, görsel tasarım ve veri gazeteciliği gibi alanlarda akademik çalışmalarımı sürdürüyorum.",
    },
    contact: {
      title: "Birlikte Çalışalım",
      description: "Projeleriniz, iş birliği teklifleriniz veya sadece tanışmak için bana ulaşabilirsiniz.",
      email: "E-posta",
      location: "Konum",
      location_val: "İstanbul, Türkiye",
    },
    footer: {
      rights: "© 2026 Arzu Topal. Tüm hakları saklıdır.",
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      tag: "New Media & Communication",
      title: "Arzu",
      surname: "Topal",
      description: "A student at Üsküdar University and a media professional candidate focusing on storytelling and social media management in the digital media world.",
      cta_contact: "Contact Me",
      cta_experience: "Experiences",
    },
    about: {
      title: "About Me",
      p1: "Hello! I'm Arzu Topal. I'm a 3rd-year student in the New Media and Communication department at Üsküdar University. My passion for the dynamism of the media world has led me to specialize in digital content production and social media management.",
      p2: "By blending my theoretical education with practical experiences, I work to strengthen the digital identities of brands and ensure they establish meaningful connections with their target audiences. Currently, I am contributing to digital media processes as an intern at Turkuvaz Media.",
      expertise: "Areas of Expertise",
      skills: "Skills",
      expertise_list: ["Social Media Management", "Digital Content Strategy", "Advertising & Marketing", "Corporate Communication"],
    },
    experience: {
      title: "Experience",
      turkuvaz: {
        date: "September 2025 - Present",
        company: "Turkuvaz Media",
        role: "Intern - Digital Media & Social Media Management",
        desc: "I play an active role in social media account management, content planning, and community management processes in the digital media department of Turkuvaz Media.",
      },
      emira: {
        date: "June 2025 - August 2025",
        company: "Emira Advertising",
        role: "Copywriter & Social Media Assistant",
        desc: "During the summer period, I gained experience in copywriting for advertising campaigns and the visual/textual preparation processes of social media content.",
      },
    },
    education: {
      title: "Education",
      university: "Üsküdar University",
      date: "2023 - 2027 (Expected)",
      degree: "New Media and Communication (Bachelor's)",
      desc: "As a 3rd-year student, I continue my academic studies in areas such as digital communication, media ethics, visual design, and data journalism.",
    },
    contact: {
      title: "Let's Work Together",
      description: "You can reach me for your projects, collaboration offers, or just to say hello.",
      email: "Email",
      location: "Location",
      location_val: "Istanbul, Turkey",
    },
    footer: {
      rights: "© 2026 Arzu Topal. All rights reserved.",
    }
  }
};

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [lang, setLang] = useState<Language>("tr");
  const [theme, setTheme] = useState<Theme>("light");

  const t = translations[lang];

  const toggleLang = () => setLang(prev => prev === "tr" ? "en" : "tr");
  const toggleTheme = () => setTheme(prev => prev === "light" ? "dark" : "light");

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "experience", "education", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`min-h-screen selection:bg-orange-100 selection:text-orange-900 transition-colors duration-300 ${theme === 'dark' ? 'dark bg-dark-bg text-slate-100' : 'bg-[#fdfcfb] text-[#1a1a1a]'}`}>
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${theme === 'dark' ? 'bg-dark-bg/80 border-slate-800' : 'bg-white/80 border-stone-100'} backdrop-blur-md`}>
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-stone-200">
              <img 
                src="https://i.imgur.com/hbsxb7t.png" 
                alt="Arzu Topal" 
                className="w-full h-full object-cover scale-150 object-top"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight">AT.</span>
          </motion.div>
          <div className="hidden md:flex space-x-8">
            {Object.keys(t.nav).map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`text-sm font-medium transition-colors hover:text-orange-600 capitalize ${
                  activeSection === item ? "text-orange-600" : (theme === 'dark' ? "text-slate-400" : "text-stone-500")
                }`}
              >
                {(t.nav as any)[item]}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleLang}
              className={`p-2 rounded-full transition-colors flex items-center gap-1 text-xs font-bold ${theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700' : 'bg-stone-100 hover:bg-stone-200'}`}
              title="Change Language"
            >
              <Languages size={16} />
              <span className="uppercase">{lang === 'tr' ? 'EN' : 'TR'}</span>
            </button>
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${theme === 'dark' ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
              title="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <motion.a
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              href="https://tr.linkedin.com/in/arzu-topal-30436531b"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-full transition-colors ${theme === 'dark' ? 'bg-slate-800 hover:bg-orange-900/30 hover:text-orange-400' : 'bg-stone-100 hover:bg-orange-100 hover:text-orange-600'}`}
            >
              <Linkedin size={18} />
            </motion.a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className={`inline-block px-3 py-1 text-xs font-bold tracking-widest uppercase rounded-full mb-6 ${theme === 'dark' ? 'bg-orange-900/30 text-orange-400' : 'bg-orange-50 text-orange-700'}`}>
                {t.hero.tag}
              </span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
                {t.hero.title} <br /> <span className="text-orange-600">{t.hero.surname}</span>
              </h1>
              <p className={`text-lg leading-relaxed max-w-md mb-8 ${theme === 'dark' ? 'text-slate-400' : 'text-stone-600'}`}>
                {t.hero.description}
              </p>
              <div className="flex space-x-4">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className={`px-8 py-4 rounded-full font-medium transition-all shadow-lg ${theme === 'dark' ? 'bg-orange-600 text-white hover:bg-orange-500 shadow-orange-900/20' : 'bg-stone-900 text-white hover:bg-stone-800 shadow-stone-200'}`}
                >
                  {t.hero.cta_contact}
                </button>
                <button 
                  onClick={() => scrollToSection('experience')}
                  className={`px-8 py-4 border rounded-full font-medium transition-all ${theme === 'dark' ? 'border-slate-700 hover:bg-slate-800' : 'border-stone-200 hover:bg-stone-50'}`}
                >
                  {t.hero.cta_experience}
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className={`aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] relative z-10 border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-stone-100 border-white/20'}`}>
                <img 
                  src="https://i.imgur.com/hbsxb7t.png" 
                  alt="Arzu Topal" 
                  className="w-full h-full object-cover scale-110 object-top transition-transform duration-700 hover:scale-125"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className={`absolute -bottom-10 -right-10 w-64 h-64 rounded-full -z-0 blur-3xl ${theme === 'dark' ? 'bg-orange-900/20' : 'bg-orange-200/30'}`}></div>
              <div className={`absolute -top-10 -left-10 w-48 h-48 rounded-full -z-0 blur-3xl ${theme === 'dark' ? 'bg-slate-800/40' : 'bg-stone-200/40'}`}></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-24 px-6 transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-900/50' : 'bg-stone-50'}`}>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
              <div className="mb-8 hidden md:block">
                <div className={`w-32 h-32 rounded-2xl overflow-hidden border-4 shadow-lg rotate-3 ${theme === 'dark' ? 'border-slate-800 shadow-black/20' : 'border-white shadow-stone-200'}`}>
                  <img 
                    src="https://i.imgur.com/hbsxb7t.png" 
                    alt="Arzu Topal" 
                    className="w-full h-full object-cover scale-125 object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <h2 className="text-3xl font-serif font-bold mb-4 sticky top-24">{t.about.title}</h2>
              <div className="w-12 h-1 bg-orange-600"></div>
            </div>
            <div className="md:w-2/3">
              <p className={`text-xl leading-relaxed mb-8 ${theme === 'dark' ? 'text-slate-300' : 'text-stone-700'}`}>
                {t.about.p1}
              </p>
              <p className={`text-lg leading-relaxed mb-12 ${theme === 'dark' ? 'text-slate-400' : 'text-stone-600'}`}>
                {t.about.p2}
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className={`text-xs font-bold uppercase tracking-widest mb-4 ${theme === 'dark' ? 'text-slate-500' : 'text-stone-400'}`}>{t.about.expertise}</h4>
                  <ul className={`space-y-2 ${theme === 'dark' ? 'text-slate-300' : 'text-stone-700'}`}>
                    {t.about.expertise_list.map(item => (
                      <li key={item} className="flex items-center gap-2"><ChevronRight size={14} className="text-orange-600" /> {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className={`text-xs font-bold uppercase tracking-widest mb-4 ${theme === 'dark' ? 'text-slate-500' : 'text-stone-400'}`}>{t.about.skills}</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Adobe Premiere", "Canva", "Meta Business", "Copywriting", "SEO", "Analiz"].map(skill => (
                      <span key={skill} className={`px-3 py-1 border rounded-full text-xs font-medium transition-colors ${theme === 'dark' ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-white border-stone-200 text-stone-600'}`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
              <h2 className="text-3xl font-serif font-bold mb-4 sticky top-24">{t.experience.title}</h2>
              <div className="w-12 h-1 bg-orange-600"></div>
            </div>
            <div className="md:w-2/3 space-y-12">
              {/* Turkuvaz Media */}
              <motion.div 
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: 20 }}
                className={`relative pl-8 border-l-2 ${theme === 'dark' ? 'border-slate-800' : 'border-stone-100'}`}
              >
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-orange-600 rounded-full border-4 border-white dark:border-dark-bg"></div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">{t.experience.turkuvaz.date}</span>
                <h3 className="text-2xl font-serif font-bold mt-2">{t.experience.turkuvaz.company}</h3>
                <p className={`font-medium mb-4 ${theme === 'dark' ? 'text-slate-400' : 'text-stone-500'}`}>{t.experience.turkuvaz.role}</p>
                <p className={`leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-stone-600'}`}>
                  {t.experience.turkuvaz.desc}
                </p>
              </motion.div>

              {/* Emira Advertising */}
              <motion.div 
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: 20 }}
                className={`relative pl-8 border-l-2 ${theme === 'dark' ? 'border-slate-800' : 'border-stone-100'}`}
              >
                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-stone-300 dark:bg-slate-700 rounded-full border-4 border-white dark:border-dark-bg"></div>
                <span className={`text-xs font-bold uppercase tracking-widest ${theme === 'dark' ? 'text-slate-500' : 'text-stone-400'}`}>{t.experience.emira.date}</span>
                <h3 className="text-2xl font-serif font-bold mt-2">{t.experience.emira.company}</h3>
                <p className={`font-medium mb-4 ${theme === 'dark' ? 'text-slate-400' : 'text-stone-500'}`}>{t.experience.emira.role}</p>
                <p className={`leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-stone-600'}`}>
                  {t.experience.emira.desc}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className={`py-24 px-6 transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-800/50' : 'bg-stone-900 text-white'}`}>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
              <h2 className="text-3xl font-serif font-bold mb-4 sticky top-24">{t.education.title}</h2>
              <div className="w-12 h-1 bg-orange-600"></div>
            </div>
            <div className="md:w-2/3">
              <div className={`p-8 rounded-3xl border transition-colors duration-300 ${theme === 'dark' ? 'bg-slate-900/50 border-slate-700' : 'bg-stone-800 border-stone-700'}`}>
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-orange-600/10 rounded-2xl">
                    <GraduationCap className="text-orange-500" size={32} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">{t.education.date}</span>
                    <h3 className="text-2xl font-serif font-bold mt-2">{t.education.university}</h3>
                    <p className={`font-medium mb-4 ${theme === 'dark' ? 'text-slate-400' : 'text-stone-400'}`}>{t.education.degree}</p>
                    <p className={`leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-stone-300'}`}>
                      {t.education.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">{t.contact.title}</h2>
          <p className={`max-w-2xl mx-auto mb-12 ${theme === 'dark' ? 'text-slate-400' : 'text-stone-600'}`}>
            {t.contact.description}
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className={`p-8 rounded-3xl transition-colors group ${theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700' : 'bg-stone-50 hover:bg-orange-50'}`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:text-orange-600 transition-colors ${theme === 'dark' ? 'bg-slate-900 text-slate-400' : 'bg-white text-stone-600'}`}>
                <Mail size={20} />
              </div>
              <h4 className="font-bold mb-2">{t.contact.email}</h4>
              <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-stone-500'}`}>satiszu@gmail.com</p>
            </div>
            <div className={`p-8 rounded-3xl transition-colors group ${theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700' : 'bg-stone-50 hover:bg-orange-50'}`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:text-orange-600 transition-colors ${theme === 'dark' ? 'bg-slate-900 text-slate-400' : 'bg-white text-stone-600'}`}>
                <Linkedin size={20} />
              </div>
              <h4 className="font-bold mb-2">LinkedIn</h4>
              <a 
                href="https://tr.linkedin.com/in/arzu-topal-30436531b" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`text-sm hover:text-orange-600 transition-colors ${theme === 'dark' ? 'text-slate-400' : 'text-stone-500'}`}
              >
                arzu-topal
              </a>
            </div>
            <div className={`p-8 rounded-3xl transition-colors group ${theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700' : 'bg-stone-50 hover:bg-orange-50'}`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:text-orange-600 transition-colors ${theme === 'dark' ? 'bg-slate-900 text-slate-400' : 'bg-white text-stone-600'}`}>
                <MapPin size={20} />
              </div>
              <h4 className="font-bold mb-2">{t.contact.location}</h4>
              <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-stone-500'}`}>{t.contact.location_val}</p>
            </div>
          </div>

          <div className="flex justify-center space-x-6">
            <a href="#" className="text-stone-400 hover:text-orange-600 transition-colors"><Instagram size={24} /></a>
            <a href="#" className="text-stone-400 hover:text-orange-600 transition-colors"><Twitter size={24} /></a>
            <a href="https://tr.linkedin.com/in/arzu-topal-30436531b" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-orange-600 transition-colors"><Linkedin size={24} /></a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t transition-colors duration-300 px-6 ${theme === 'dark' ? 'border-slate-800' : 'border-stone-100'}`}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-stone-400 text-sm">
            {t.footer.rights}
          </p>
          <div className="flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-stone-400 hover:text-orange-600 transition-colors text-sm">{t.nav.home}</button>
            <button onClick={() => scrollToSection('about')} className="text-stone-400 hover:text-orange-600 transition-colors text-sm">{t.nav.about}</button>
            <button onClick={() => scrollToSection('contact')} className="text-stone-400 hover:text-orange-600 transition-colors text-sm">{t.nav.contact}</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
