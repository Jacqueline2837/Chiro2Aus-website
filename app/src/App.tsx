import { useState, useEffect } from 'react';
import {
  Menu, X, ChevronDown, BookOpen, FileText, Shield, Stethoscope,
  Search, Users, MapPin, Briefcase, Clock, DollarSign, Award,
  Mail, Instagram, Linkedin, Facebook, Youtube,
  CheckCircle, ChevronRight, ScrollText, Globe,
  ClipboardCheck, Package, BookMarked, GraduationCap, ShoppingBag
} from 'lucide-react';
import './App.css';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [highlightedGuide, setHighlightedGuide] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const faqs = [
    { q: 'Can I start working after receiving my AHPRA registration?', a: 'Technically yes, but most clinics will want your Medicare provider number which is a separate process via PRODA. You can start working once you have general registration, but having your provider number sorted makes billing much smoother.' },
    { q: 'How long does the CCEA exam process take?', a: 'The full process from desktop audit to passing all 8 exam components typically takes 6–12 months. The desktop audit alone takes 6–12 weeks, and most candidates spend 6–8 months studying for the exams. AHPRA registration adds another ~12 weeks after passing.' },
    { q: 'What documents do I need for the desktop audit?', a: 'You will need various forms of ID, checks from your governing body (GCC in the UK), your university transcript and CV, and professional references. Make sure everything is certified and up to date before submitting.' },
    { q: 'Can I work while waiting for AHPRA registration?', a: 'No. You must have full AHPRA general registration before you can practise as a chiropractor in Australia. There are no exceptions to this rule.' },
    { q: 'How much does the whole process cost?', a: 'The desktop audit costs approximately £465 (~$930 AUD), the AHPRA application fee is $392 AUD, plus CCEA exam fees, English language testing, flights, and initial setup costs. Budget around $5,000–$7,000 AUD total.' },
    { q: 'What are the biggest differences between UK and Australian practice?', a: 'Key differences include radiographic positioning and dosing standards, scope of practice variations, a more formal job market, and different continuing education requirements. The CCEA exams cover these differences in depth.' },
    { q: 'Where is the best place to look for chiropractic jobs?', a: 'Chiro Classified (chiroclassified.com.au) is the best platform for chiropractic-specific roles in Australia. Also check Seek, LinkedIn, and the Chiro Classified Facebook page for locum and permanent opportunities.' },
  ];

  const guides = [
    {
      id: 'audit',
      icon: <ClipboardCheck className="w-6 h-6" />,
      badge: 'Admin',
      title: 'Desktop Audit Guide',
      subtitle: 'Get Your Application Right First Time',
      price: 15,
      pages: '19',
      words: '3,100',
      description: 'The desktop audit is your first hurdle. One mistake and you are waiting 6–12 weeks for a response that tells you to start over. This guide covers exactly what documents you need, how to format them, and the common errors that delay applications.',
      features: [
        'Complete document checklist with format requirements',
        'Step-by-step walkthrough of the audit process',
        'Common mistakes that trigger delays (and how to avoid them)',
        'Timelines and what to expect at each stage',
        'Personal notes from my own audit experience',
        'GCC check process explained',
      ],
      bestFor: 'Anyone about to start or currently doing their CCEA desktop audit',
      colour: 'c4853f',
    },
    {
      id: 'register',
      icon: <FileText className="w-6 h-6" />,
      badge: 'Admin',
      title: 'Get Registered Guide',
      subtitle: 'AHPRA, Insurance & Memberships',
      price: 15,
      pages: '15',
      words: '2,200',
      description: 'Passing the CCEA is only half the battle. Navigating AHPRA registration, professional indemnity insurance, and Australian chiropractic memberships is a maze. This guide is the roadmap I wish I had — every step, every cost, every timeline.',
      features: [
        'Complete AHPRA application walkthrough with timelines',
        'Professional indemnity insurance: who to use, what it costs',
        'Chiropractic association memberships explained (ACA, CAA)',
        'What to do while you wait for registration (~12 weeks)',
        'Medicare provider number and billing setup',
        'Real cost breakdowns in AUD — no surprises',
      ],
      bestFor: 'Anyone who has passed (or is about to sit) the CCEA exams',
      colour: '207a72',
    },
    {
      id: 'ccea-bank',
      icon: <GraduationCap className="w-6 h-6" />,
      badge: 'Exam Prep',
      title: 'CCEA Board Exam Study Guide',
      subtitle: '125 Questions + 20 Cases Across All Formats',
      price: 45,
      pages: '50+',
      words: '16,200',
      description: 'I compiled all the study resources I used to pass the CCEA, organised around exactly how they structure the exams. This 50+ page guide covers the specific topics and question formats you will face — 125 practice questions (MCQ, EMQ, SAQ) and 20 case scenarios drawn from my university notes and exam experience. Extremity views, capsular patterns, tumour identification, cord lesions, ARPANSA regulations, and AHPRA requirements for international applicants — all in one place.',
      features: [
        '55 MCQs with detailed answers across all subjects',
        '45 EMQs in 9 themed sets (tumours, fractures, positioning, cord lesions, AHPRA)',
        '20 SAQ case scenarios with model answers and mark allocations',
        'Complete extremity radiographic positioning tables — what view shows what',
        'Capsular patterns for every joint (exam favourite)',
        'Spinal cord syndromes expanded (7 conditions, clinical features, causes)',
        'Tumour & fracture identification — the Radiopedia focus',
        'ARPANSA radiation regulations (Australian-specific)',
        'AHPRA & international applicant safety requirements',
        'Nephrotic vs Nephritic syndrome — high-yield general medicine',
      ],
      bestFor: 'Anyone preparing for the CCEA written exams — this is the most comprehensive targeted resource available',
      colour: '8b6bb0',
      featured: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f3ee]">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#f5f3ee]/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button onClick={() => scrollTo('hero')} className="flex items-center gap-2">
              <img src="/logo.png" alt="Chiro2Aus" className="h-10 w-auto" />
            </button>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5a6b62]">
              <button onClick={() => scrollTo('story')} className="hover:text-[#207a72] transition-colors">My Story</button>
              <button onClick={() => scrollTo('ccea')} className="hover:text-[#207a72] transition-colors">CCEA Exams</button>
              <button onClick={() => scrollTo('ahpra')} className="hover:text-[#207a72] transition-colors">AHPRA</button>
              <button onClick={() => scrollTo('jobs')} className="hover:text-[#207a72] transition-colors">Find a Job</button>
              <button onClick={() => scrollTo('guides')} className="hover:text-[#207a72] transition-colors font-semibold text-[#207a72]">Guides</button>
              <button onClick={() => scrollTo('faq')} className="hover:text-[#207a72] transition-colors">FAQ</button>
              <button onClick={() => scrollTo('guides')} className="bg-[#207a72] text-white px-5 py-2 rounded-full text-xs font-semibold tracking-wider hover:bg-[#1a635c] transition-colors">GET THE GUIDES</button>
            </div>
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#2d3436]" /> : <Menu className="w-6 h-6 text-[#2d3436]" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#f5f3ee] border-t border-[#d8e0dc] px-4 py-4 space-y-3">
            <button onClick={() => scrollTo('story')} className="block w-full text-left text-[#5a6b62] py-2">My Story</button>
            <button onClick={() => scrollTo('ccea')} className="block w-full text-left text-[#5a6b62] py-2">CCEA Exams</button>
            <button onClick={() => scrollTo('ahpra')} className="block w-full text-left text-[#5a6b62] py-2">AHPRA</button>
            <button onClick={() => scrollTo('jobs')} className="block w-full text-left text-[#5a6b62] py-2">Find a Job</button>
            <button onClick={() => scrollTo('guides')} className="block w-full text-left text-[#207a72] font-semibold py-2">Guides</button>
            <button onClick={() => scrollTo('faq')} className="block w-full text-left text-[#5a6b62] py-2">FAQ</button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/hero-bg.jpg" alt="Australian coastline" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="text-white/80 text-xs sm:text-sm tracking-[0.25em] uppercase mb-6 border border-white/30 inline-block px-4 py-1.5 rounded-full">From UK & Europe to Australia</p>
          <h1 className="text-white text-4xl sm:text-5xl md:text-7xl font-light leading-tight mb-2">
            Your Chiropractic<br />
            <span className="text-[#e8c9a8]">Australian Dream</span><br />
            Starts Here
          </h1>
          <p className="text-white/80 text-sm sm:text-base max-w-xl mx-auto mt-6 mb-8 leading-relaxed">
            I've walked the path from UK chiropractor to Australian practitioner. Let me guide you through board exams, AHPRA registration, and landing your dream job — step by step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => scrollTo('guides')} className="bg-[#207a72] text-white px-8 py-3.5 rounded-full text-sm font-semibold tracking-wider hover:bg-[#1a635c] transition-colors flex items-center justify-center gap-2">
              <ShoppingBag className="w-4 h-4" /> VIEW THE GUIDES <ChevronRight className="w-4 h-4" />
            </button>
            <button onClick={() => scrollTo('story')} className="border border-white/50 text-white px-8 py-3.5 rounded-full text-sm font-semibold tracking-wider hover:bg-white/10 transition-colors">
              READ MY STORY
            </button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-widest uppercase">
          Scroll<br /><ChevronDown className="w-4 h-4 mx-auto mt-1 animate-bounce" />
        </div>
      </section>

      {/* My Story */}
      <section id="story" className="py-20 sm:py-28 bg-[#f5f3ee]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img src="/story-image.jpg" alt="Dr Jacqueline Jacob" className="w-full aspect-[4/5] object-cover object-top" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-md p-4 hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="bg-[#e8f4f3] p-2.5 rounded-full">
                    <Shield className="w-5 h-5 text-[#207a72]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#5a6b62]">AHPRA 2025</p>
                    <p className="text-xs font-semibold text-[#2d3436]">Registered Chiropractor</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <p className="text-[#207a72] text-xs tracking-[0.2em] uppercase font-semibold mb-3">My Journey</p>
              <h2 className="text-4xl sm:text-5xl font-light text-[#2d3436] mb-2">I Was Where</h2>
              <h2 className="text-4xl sm:text-5xl font-light text-[#d4a574] mb-6">You Are Now</h2>
              <div className="space-y-4 text-[#5a6b62] text-sm leading-relaxed">
                <p>My name is <strong className="text-[#2d3436]">Jacqueline Jacob</strong>. I graduated from <strong className="text-[#2d3436]">AECC UC in Bournemouth</strong> in <strong className="text-[#2d3436]">2022</strong> and spent <strong className="text-[#2d3436]">2.5 years</strong> working in the UK before making the leap to Australia. Like many of you, I dreamed of the Australian lifestyle — the sunshine, the outdoor culture, and the incredible work-life balance. But the migration process felt overwhelming at times.</p>
                <p>I spent months researching, studying for the CCEA exams, and navigating the AHPRA registration process. I made mistakes, learned expensive lessons, and eventually cracked the code. Now I'm a registered chiropractor practicing at <strong className="text-[#2d3436]">Australian Children's Chiropractic Centre in Newcastle, NSW</strong> — living the dream I once thought was out of reach.</p>
                <p>I created Chiro2Aus because I believe every UK and European chiropractor deserves a clear, proven roadmap to practice in Australia. No more confusion. No more guessing. Just actionable guidance from someone who's done it.</p>
              </div>
              <div className="flex flex-wrap gap-3 mt-8">
                <span className="flex items-center gap-2 bg-[#e8f4f3] px-4 py-2.5 rounded-full text-xs font-medium text-[#207a72]">
                  <ScrollText className="w-4 h-4" /> UK Graduate<br /><span className="text-[#5a6b62]">AECC UC Bournemouth</span>
                </span>
                <span className="flex items-center gap-2 bg-[#e8f4f3] px-4 py-2.5 rounded-full text-xs font-medium text-[#207a72]">
                  <MapPin className="w-4 h-4" /> Now Practicing<br /><span className="text-[#5a6b62]">Newcastle, NSW</span>
                </span>
                <span className="flex items-center gap-2 bg-[#e8f4f3] px-4 py-2.5 rounded-full text-xs font-medium text-[#207a72]">
                  <Shield className="w-4 h-4" /> AHPRA Registered<br /><span className="text-[#5a6b62]">Since 2025</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CCEA Exams */}
      <section id="ccea" className="py-20 sm:py-28 bg-[#f5f3ee]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#207a72] text-xs tracking-[0.2em] uppercase font-semibold mb-3">The CCEA Exams</p>
            <h2 className="text-4xl sm:text-5xl font-light text-[#2d3436] mb-2">8 Components, 1 Goal:</h2>
            <h2 className="text-4xl sm:text-5xl font-light text-[#207a72] mb-6">Pass the CCEA</h2>
            <p className="text-[#5a6b62] text-sm max-w-3xl mx-auto leading-relaxed">
              The <strong className="text-[#2d3436]">Council of Chiropractic Education Australasia (CCEA)</strong> exam is comprised of <strong className="text-[#2d3436]">5 written exams, 1 OSCE-style case, and 2 practical exams</strong>. Some key differences from the UK are positioning and radiation doses. Here is exactly what you will face:
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <span className="bg-[#e8f4f3] text-[#207a72] px-4 py-1.5 rounded-full text-xs font-semibold">5 Written Exams</span>
              <span className="bg-[#fff0e8] text-[#c4853f] px-4 py-1.5 rounded-full text-xs font-semibold">1 OSCE/Viva</span>
              <span className="bg-[#f0e8f8] text-[#8b6bb0] px-4 py-1.5 rounded-full text-xs font-semibold">1 Computer-Based</span>
              <span className="bg-[#e8f0e8] text-[#5a8b5a] px-4 py-1.5 rounded-full text-xs font-semibold">2 Practical Exams</span>
            </div>
          </div>

          {/* Desktop Audit */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-[#e8e4dc] mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#fff0e8] p-2.5 rounded-xl">
                <FileText className="w-5 h-5 text-[#c4853f]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#2d3436]">Desktop Audit — Before You Can Sit the Exams</h3>
                <span className="text-[10px] bg-[#ffe0e0] text-[#c44545] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">Required First</span>
              </div>
            </div>
            <p className="text-[#5a6b62] text-sm mb-6">Before you fly out to Australia, you must pass a desktop audit to confirm your eligibility to sit the CCEA exams.</p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-[#f8f6f2] rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-3.5 h-3.5 text-[#d4a574]" />
                  <span className="text-[10px] uppercase tracking-wider text-[#8a9a90]">Processing Time</span>
                </div>
                <p className="text-sm font-semibold text-[#2d3436]">6–12 Weeks</p>
              </div>
              <div className="bg-[#f8f6f2] rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-3.5 h-3.5 text-[#d4a574]" />
                  <span className="text-[10px] uppercase tracking-wider text-[#8a9a90]">Cost</span>
                </div>
                <p className="text-sm font-semibold text-[#2d3436]">&pound;465 / ~$930 AUD</p>
              </div>
              <div className="bg-[#f8f6f2] rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#d4a574]" />
                  <span className="text-[10px] uppercase tracking-wider text-[#8a9a90]">Outcome</span>
                </div>
                <p className="text-sm font-semibold text-[#2d3436]">Invitation to Sit Exams</p>
              </div>
            </div>
            <p className="text-[10px] uppercase tracking-wider text-[#8a9a90] mb-3">Required Documents</p>
            <div className="grid grid-cols-2 gap-2 mb-6">
              <span className="flex items-center gap-2 text-xs text-[#5a6b62]"><CheckCircle className="w-3.5 h-3.5 text-[#207a72]" /> Various forms of ID</span>
              <span className="flex items-center gap-2 text-xs text-[#5a6b62]"><CheckCircle className="w-3.5 h-3.5 text-[#207a72]" /> Checks from governing body (GCC)</span>
              <span className="flex items-center gap-2 text-xs text-[#5a6b62]"><CheckCircle className="w-3.5 h-3.5 text-[#207a72]" /> University transcript and CV</span>
              <span className="flex items-center gap-2 text-xs text-[#5a6b62]"><CheckCircle className="w-3.5 h-3.5 text-[#207a72]" /> Professional references</span>
            </div>
            <div className="bg-[#e8f4f3] rounded-xl p-4 flex items-start gap-3">
              <Stethoscope className="w-5 h-5 text-[#207a72] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-[#5a6b62]"><strong className="text-[#2d3436]">Currently at the desktop audit stage?</strong> Check out my <button onClick={() => scrollTo('guides')} className="text-[#207a72] font-semibold underline">Desktop Audit Guide</button> — it covers exactly what you need so your application goes through smoothly the first time.</p>
            </div>
          </div>

          {/* 8 Exam Components */}
          <div className="mb-8">
            <h3 className="text-center text-lg font-semibold text-[#2d3436] mb-8">The 8 Exam Components</h3>
            <p className="text-center text-xs text-[#8a9a90] mb-8">What to expect when you sit the CCEA</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { num: '01', type: 'Written', time: '2 Hours', title: 'Neurology and Orthopaedics', desc: 'Comprehensive assessment of neuroanatomy, orthopaedic conditions of the spine and extremities, and neurological pathology.' },
              { num: '02', type: 'Written', time: '2 Hours', title: 'Differential Diagnosis & General Medicine', desc: 'Clinical reasoning frameworks covering GI, cardiac, respiratory, and endocrine systems. Your ability to differentiate between musculoskeletal and visceral pathology.' },
              { num: '03', type: 'Written', time: '2 Hours', title: 'Diagnostic Imaging — Theory', desc: 'The theory learnt about different conditions related to clinical imaging — e.g. Spondylolisthesis grading, DISH signs, Scheuermann disease, and other conditions you need to recognise on imaging.' },
              { num: '04', type: 'Written', time: '2 Hours', title: 'Radiography', desc: 'Radiographic positioning, radiation dose standards specific to Australia, patient protection protocols, and the technical aspects of producing diagnostic images.' },
              { num: '05', type: 'Computer', time: '30 Mins', title: 'Radiography Image Interpretation', desc: 'Computer-based assessment of your ability to read and interpret radiographic images. Spot the pathology, identify normal variants, and recognise when further imaging is needed.' },
              { num: '06', type: 'Practical', time: '30 Mins', title: 'Manipulative Skills Technique', desc: 'Practical demonstration of your adjusting technique, including spinal manipulation, mobilisation, and extremity adjusting. Technique and patient safety are key.' },
              { num: '07', type: 'Viva/OSCE', time: '1 Hour', title: 'Clinical Case — Viva / OSCE', desc: 'Real-life clinical scenarios presented verbally. You will be assessed on history taking, examination, diagnosis, treatment planning, and patient communication.' },
              { num: '08', type: 'Practical', time: '15 Mins', title: 'CCEA boards', desc: 'Hands-on demonstration of correct radiographic positioning. Australian-specific protocols and patient shielding requirements are assessed.' },
            ].map((exam) => (
              <div key={exam.num} className="bg-white rounded-2xl p-6 shadow-sm border border-[#e8e4dc]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[#8a9a90] text-sm font-medium">{exam.num}</span>
                    <span className="text-[10px] bg-[#e8f4f3] text-[#207a72] px-2 py-0.5 rounded-full font-semibold uppercase">{exam.type}</span>
                  </div>
                  <span className="flex items-center gap-1 text-[10px] text-[#8a9a90] bg-[#f8f6f2] px-2 py-1 rounded-full">
                    <Clock className="w-3 h-3" /> {exam.time}
                  </span>
                </div>
                <h4 className="text-base font-semibold text-[#2d3436] mb-2">{exam.title}</h4>
                <p className="text-xs text-[#5a6b62] leading-relaxed">{exam.desc}</p>
              </div>
            ))}
          </div>

          {/* Study Tips */}
          <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-[#e8e4dc]">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-[#fff0e8] p-2.5 rounded-xl">
                <Award className="w-5 h-5 text-[#c4853f]" />
              </div>
              <h3 className="text-lg font-semibold text-[#2d3436]">My Top Study Tips</h3>
            </div>
            <div className="space-y-4">
              {[
                '6-8 months of revision allows you to cover a lot of topics alongside working — start early, the CCEA covers extensive ground across 8 separate components',
                'Focus heavily on radiography and clinical imaging — brush up on imaging techniques for certain views and learn the Australian version, not the UK version',
                'Study the theory behind clinical imaging conditions — Spondylolisthesis grading, DISH signs, various arthropathies presentations, cancerous identification, and other radiographic presentations',
                'There is a CCEA Facebook group page you can join — connect with others going through the same process',
              ].map((tip, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-[#e8f4f3] rounded-full flex items-center justify-center text-[#207a72] text-xs font-bold">{i + 1}</span>
                  <p className="text-sm text-[#5a6b62] leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AHPRA Registration */}
      <section id="ahpra" className="py-20 sm:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#207a72] text-xs tracking-[0.2em] uppercase font-semibold mb-3">AHPRA Registration</p>
            <h2 className="text-4xl sm:text-5xl font-light text-[#2d3436] mb-2">The AHPRA Process,</h2>
            <h2 className="text-4xl sm:text-5xl font-light text-[#207a72] mb-6">Step by Step</h2>
            <p className="text-[#5a6b62] text-sm max-w-2xl mx-auto">Navigating the Australian Health Practitioner Regulation Agency (AHPRA) can feel daunting. Here's the exact process I followed — with timelines, costs, and insider tips.</p>
          </div>

          {/* Quick Overview */}
          <div className="bg-[#e8f4f3] rounded-2xl p-6 mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-[#207a72]" />
              <span className="text-sm font-semibold text-[#2d3436]">Quick Overview</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
              <div className="bg-white rounded-xl p-4">
                <FileText className="w-4 h-4 text-[#207a72] mb-2" />
                <p className="text-sm font-semibold text-[#2d3436]">6 stages</p>
                <p className="text-[10px] text-[#8a9a90]">Total Steps</p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <Clock className="w-4 h-4 text-[#207a72] mb-2" />
                <p className="text-sm font-semibold text-[#2d3436]">~12 weeks</p>
                <p className="text-[10px] text-[#8a9a90]">Processing Time</p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <DollarSign className="w-4 h-4 text-[#207a72] mb-2" />
                <p className="text-sm font-semibold text-[#2d3436]">$392 AUD</p>
                <p className="text-[10px] text-[#8a9a90]">Fee</p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <CheckCircle className="w-4 h-4 text-[#207a72] mb-2" />
                <p className="text-sm font-semibold text-[#2d3436]">General</p>
                <p className="text-[10px] text-[#8a9a90]">Registration</p>
              </div>
            </div>
            <div className="bg-[#fffaf0] rounded-xl p-4 flex items-start gap-3">
              <span className="text-[#c4853f] text-lg flex-shrink-0">!</span>
              <p className="text-xs text-[#5a6b62]"><strong className="text-[#2d3436]">Important:</strong> The $392 fee does not include your professional indemnity insurance or Chiropractic Association membership fees, which are required separately to practice in Australia.</p>
            </div>
          </div>

          {/* Timeline Steps */}
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-[#d8e0dc]" />
            {[
              { step: '1', label: 'Start here', cost: 'Free to begin', title: 'Begin Your AHPRA Application', desc: 'Once you have your CCEA certificate, you can begin the process of applying to AHPRA. You will need to have your address and phone number ready to progress through the application.' },
              { step: '2', label: '1 day', cost: 'Free', title: 'Create Online AHPRA Account', desc: 'Register for an account on the AHPRA online portal. You will need your passport, proof of address, qualification documents, and contact details ready.' },
              { step: '3', label: '2-3 hours', cost: '$392 AUD', title: 'Submit Application & Documents', desc: 'Complete the online application form and upload certified copies of your CCEA certificate, degree, transcripts, passport, proof of identity, and any additional qualifications.' },
              { step: '4', label: 'Part of processing', cost: 'Included in $392', title: 'Criminal History Check', desc: 'AHPRA will conduct an international criminal history check. You will need to provide a police certificate from the UK and any country you have lived in for 6+ months.' },
              { step: '5', label: '~12 weeks', cost: 'Included in $392', title: 'Application Review & Processing', desc: 'AHPRA reviews your application, verifies your CCEA certificate and documents, and completes all required background checks. Processing time is approximately 12 weeks.' },
              { step: '6', label: 'Notification via email', cost: 'Annual renewal fee applies', title: 'General Registration Granted', desc: 'Once approved, you will be granted general registration allowing you to practice as a chiropractor in Australia.' },
            ].map((s, i) => (
              <div key={i} className="relative pl-12 pb-8 last:pb-0">
                <div className={`absolute left-2.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${i === 5 ? 'bg-[#207a72] border-[#207a72]' : 'bg-white border-[#d8e0dc]'}`}>
                  {i === 5 && <CheckCircle className="w-3 h-3 text-white" />}
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e8e4dc]">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-[10px] bg-[#e8f4f3] text-[#207a72] px-2 py-0.5 rounded-full font-bold uppercase">Step {s.step}</span>
                    <span className="flex items-center gap-1 text-[10px] text-[#8a9a90]"><Clock className="w-3 h-3" /> {s.label}</span>
                    <span className="flex items-center gap-1 text-[10px] text-[#8a9a90]"><DollarSign className="w-3 h-3" /> {s.cost}</span>
                  </div>
                  <h4 className="text-base font-semibold text-[#2d3436] mb-1">{s.title}</h4>
                  <p className="text-xs text-[#5a6b62] leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-[#5a6b62] text-sm mb-4">Want the complete timeline with all my personal notes, document checklists, and cost breakdowns?</p>
            <button onClick={() => scrollTo('guides')} className="bg-[#207a72] text-white px-8 py-3.5 rounded-full text-sm font-semibold tracking-wider hover:bg-[#1a635c] transition-colors inline-flex items-center gap-2">
              Get the Full Guide <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Finding Work */}
      <section id="jobs" className="py-20 sm:py-28 bg-[#f5f3ee]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#207a72] text-xs tracking-[0.2em] uppercase font-semibold mb-3">Finding Work</p>
            <h2 className="text-4xl sm:text-5xl font-light text-[#2d3436] mb-2">Land Your Dream</h2>
            <h2 className="text-4xl sm:text-5xl font-light text-[#d4a574] mb-6">Chiropractic Job</h2>
            <p className="text-[#5a6b62] text-sm max-w-3xl mx-auto leading-relaxed">
              Finding the right position as an international chiropractor takes research and persistence. The job market here is a lot more formal than the UK — there are many clinics, but finding one that practises the way you do and has similar values is very important. Here is everything I learned about finding work in Australia.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-[#2d3436] mb-6">My Insider Tips</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {[
              { icon: <FileText className="w-5 h-5" />, title: 'Send a Cover Letter with Your CV', desc: 'The Australian chiropractic job market is a lot more professional than the UK. Always send a cover letter alongside your CV explaining why you are applying and what you bring to the practice. A well-written cover letter makes a huge difference and shows you have done your research on the clinic.' },
              { icon: <Search className="w-5 h-5" />, title: 'Use Chiro Classified', desc: 'Chiro Classified (chiroclassified.com.au) is the go-to platform for chiropractic opportunities in Australia. Also join their Facebook page — practice owners and locum opportunities are constantly posted there. It is an active community where you can connect directly with practice owners, find last-minute locum cover, and get a feel for what is available in your area.' },
              { icon: <Globe className="w-5 h-5" />, title: 'Build Your Network Early', desc: 'Start connecting with Australian chiropractors before you arrive. Attend local association events, join online communities, and reach out to practitioners in the area you want to work. Many jobs are filled through word of mouth before they are ever advertised.' },
              { icon: <MapPin className="w-5 h-5" />, title: 'Find a Clinic That Shares Your Values', desc: 'There are a lot of clinics in Australia, but finding one that practises the way you do and has similar values is very important. Research each clinic thoroughly — look at their website, social media, and patient reviews. Make sure their approach to care aligns with yours before applying.' },
              { icon: <Briefcase className="w-5 h-5" />, title: 'Be Open to Different Locations', desc: 'While major cities like Sydney and Melbourne have plenty of opportunities, do not overlook smaller cities and regional areas. Regional practices often offer better packages, less competition, and a more relaxed lifestyle. Keep an open mind about where you start your Australian career.' },
            ].map((tip, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-[#e8e4dc]">
                <div className="bg-[#e8f4f3] w-10 h-10 rounded-xl flex items-center justify-center text-[#207a72] mb-4">
                  {tip.icon}
                </div>
                <h4 className="text-sm font-semibold text-[#2d3436] mb-2">{tip.title}</h4>
                <p className="text-xs text-[#5a6b62] leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-semibold text-[#2d3436] mb-6 text-center">Where to Look</h3>
          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <a href="https://chiroclassified.com.au" target="_blank" rel="noopener noreferrer" className="bg-white rounded-2xl p-6 shadow-sm border border-[#e8e4dc] text-center hover:shadow-md transition-shadow">
              <p className="text-sm font-semibold text-[#207a72] mb-1">Chiro Classified</p>
              <p className="text-[10px] text-[#8a9a90] mb-2">chiroclassified.com.au</p>
              <span className="text-[10px] bg-[#e8f4f3] text-[#207a72] px-2 py-0.5 rounded-full font-semibold">Best Option</span>
            </a>
            <a href="https://seek.com.au" target="_blank" rel="noopener noreferrer" className="bg-white rounded-2xl p-6 shadow-sm border border-[#e8e4dc] text-center hover:shadow-md transition-shadow">
              <p className="text-sm font-semibold text-[#2d3436] mb-1">Seek</p>
              <p className="text-[10px] text-[#8a9a90] mb-2">seek.com.au</p>
              <span className="text-[10px] bg-[#f8f6f2] text-[#8a9a90] px-2 py-0.5 rounded-full font-semibold">General</span>
            </a>
            <a href="https://linkedin.com/jobs" target="_blank" rel="noopener noreferrer" className="bg-white rounded-2xl p-6 shadow-sm border border-[#e8e4dc] text-center hover:shadow-md transition-shadow">
              <p className="text-sm font-semibold text-[#2d3436] mb-1">LinkedIn Jobs</p>
              <p className="text-[10px] text-[#8a9a90] mb-2">linkedin.com/jobs</p>
              <span className="text-[10px] bg-[#f8f6f2] text-[#8a9a90] px-2 py-0.5 rounded-full font-semibold">General</span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 sm:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#207a72] text-xs tracking-[0.2em] uppercase font-semibold mb-3">FAQ</p>
            <h2 className="text-4xl sm:text-5xl font-light text-[#2d3436] mb-2">Answers to Your</h2>
            <h2 className="text-4xl sm:text-5xl font-light text-[#d4a574] mb-6">Most Common Questions</h2>
            <p className="text-[#5a6b62] text-sm">I have been exactly where you are. Here are honest answers to the questions I get asked most often.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-[#e8e4dc] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-[#f8f6f2] transition-colors"
                >
                  <span className="flex items-center gap-3 text-sm text-[#2d3436]">
                    <span className="text-[#d4a574]"><ChevronDown className={`w-4 h-4 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} /></span>
                    {faq.q}
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 pl-11">
                    <p className="text-xs text-[#5a6b62] leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 sm:py-28 bg-[#f5f3ee]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#207a72] text-xs tracking-[0.2em] uppercase font-semibold mb-3">Get in Touch</p>
          <h2 className="text-4xl sm:text-5xl font-light text-[#2d3436] mb-2">Still Have</h2>
          <h2 className="text-4xl sm:text-5xl font-light text-[#d4a574] mb-6">Questions?</h2>
          <p className="text-[#5a6b62] text-sm max-w-xl mx-auto mb-8">
            I am here to help. Whether you are at the very start of your journey or deep into the process, send me an email with any questions about the CCEA exams, AHPRA registration, finding a job, or life as a chiropractor in Australia. No question is too small.
          </p>
          <a href="mailto:info@chiro2aus.com" className="inline-flex items-center gap-3 bg-[#207a72] text-white px-8 py-4 rounded-full text-sm font-semibold tracking-wider hover:bg-[#1a635c] transition-colors">
            <Mail className="w-5 h-5" /> Email Me
          </a>
        </div>
      </section>

      {/* GUIDES SECTION — Products */}
      <section id="guides" className="py-20 sm:py-28 bg-[#1a1e1c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[#d4a574] text-xs tracking-[0.2em] uppercase font-semibold mb-3">Study Guides & Resources</p>
            <h2 className="text-4xl sm:text-5xl font-light text-white mb-2">The Guides I Wish</h2>
            <h2 className="text-4xl sm:text-5xl font-light text-[#d4a574] mb-6">I Had From Day One</h2>
            <p className="text-white/60 text-sm max-w-2xl mx-auto">
              Every hour of research, every mistake, every lesson learned — distilled into clear, actionable guides. These are the exact resources I wish existed when I started my journey from the UK to Australia.
            </p>
          </div>

          {/* Individual Guide Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {guides.map((guide) => (
              <div
                key={guide.id}
                className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
                  guide.featured
                    ? 'bg-[#2a2038] border-2 border-[#8b6bb0]/40 ring-2 ring-[#8b6bb0]/20 scale-[1.02] md:scale-105'
                    : 'bg-[#232726] border border-white/10'
                } ${highlightedGuide === guide.id ? 'ring-2 ring-[#d4a574]/50' : ''}`}
                onMouseEnter={() => setHighlightedGuide(guide.id)}
                onMouseLeave={() => setHighlightedGuide(null)}
              >
                {guide.featured && (
                  <div className="absolute top-0 left-0 right-0 bg-[#8b6bb0] text-white text-[10px] font-bold uppercase tracking-widest text-center py-1.5">
                    Most Popular — Best Value
                  </div>
                )}
                <div className={`p-6 ${guide.featured ? 'pt-10' : ''}`}>
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2.5 rounded-xl ${guide.featured ? 'bg-[#8b6bb0]/20 text-[#b8a0d4]' : guide.id === 'audit' ? 'bg-[#c4853f]/20 text-[#d4a574]' : 'bg-[#207a72]/20 text-[#5ac4b8]'}`}>
                      {guide.icon}
                    </div>
                    <div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${guide.featured ? 'bg-[#8b6bb0]/20 text-[#b8a0d4]' : guide.id === 'audit' ? 'bg-[#c4853f]/20 text-[#d4a574]' : 'bg-[#207a72]/20 text-[#5ac4b8]'}`}>
                        {guide.badge}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-white text-lg font-semibold mb-1">{guide.title}</h3>
                  <p className="text-white/50 text-xs mb-4 italic">{guide.subtitle}</p>

                  <p className="text-white/60 text-xs leading-relaxed mb-4">{guide.description}</p>

                  {/* Stats */}
                  <div className="flex gap-4 mb-4">
                    <div className="flex items-center gap-1.5 text-[10px] text-white/40">
                      <BookOpen className="w-3 h-3" /> {guide.pages} pages
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-white/40">
                      <FileText className="w-3 h-3" /> {guide.words}+ words
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-1.5 mb-6">
                    {guide.features.slice(0, 4).map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-[11px] text-white/60">
                        <CheckCircle className={`w-3 h-3 flex-shrink-0 mt-0.5 ${guide.featured ? 'text-[#8b6bb0]' : 'text-[#207a72]'}`} />
                        {f}
                      </li>
                    ))}
                    {guide.features.length > 4 && (
                      <li className="text-[10px] text-white/40 italic pl-5">+ {guide.features.length - 4} more...</li>
                    )}
                  </ul>

                  {/* Price & CTA */}
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-white text-2xl font-light">&pound;{guide.price}</p>
                    </div>
                    <button className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-colors ${
                      guide.featured
                        ? 'bg-[#8b6bb0] text-white hover:bg-[#7a5fa0]'
                        : 'bg-[#207a72] text-white hover:bg-[#1a635c]'
                    }`}>
                      Get This Guide
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bundle Banner */}
          <div className="bg-[#207a72]/10 border border-[#207a72]/30 rounded-2xl p-6 sm:p-8 mb-12">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-shrink-0">
                <div className="bg-[#207a72] p-4 rounded-2xl">
                  <Package className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-white text-xl font-semibold mb-1">Complete Package — All 3 Guides</h3>
                <p className="text-white/60 text-sm mb-2">Get the Desktop Audit Guide, Get Registered Guide, and the CCEA Board Exam Study Guide together. Covers every stage of your journey from desktop audit to passing the exams.</p>
                <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
                  <span className="text-white/40 text-sm line-through">&pound;75</span>
                  <span className="text-[#d4a574] text-3xl font-light">&pound;60</span>
                  <span className="text-[#207a72] text-xs bg-[#e8f4f3] px-3 py-1 rounded-full font-semibold">Save &pound;15</span>
                </div>
              </div>
              <div className="flex-shrink-0">
                <button className="bg-[#d4a574] text-[#1a1e1c] px-8 py-3.5 rounded-full text-sm font-bold tracking-wider hover:bg-[#c4956a] transition-colors flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4" /> Buy the Bundle
                </button>
              </div>
            </div>
          </div>

          {/* Testimonials / Social Proof */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div>
              <BookMarked className="w-5 h-5 text-[#207a72] mx-auto mb-2" />
              <p className="text-white text-2xl font-light">3</p>
              <p className="text-white/40 text-xs">In-Depth Guides</p>
            </div>
            <div>
              <FileText className="w-5 h-5 text-[#207a72] mx-auto mb-2" />
              <p className="text-white text-2xl font-light">125</p>
              <p className="text-white/40 text-xs">Practice Questions</p>
            </div>
            <div>
              <GraduationCap className="w-5 h-5 text-[#207a72] mx-auto mb-2" />
              <p className="text-white text-2xl font-light">20</p>
              <p className="text-white/40 text-xs">Case Scenarios</p>
            </div>
            <div>
              <Users className="w-5 h-5 text-[#207a72] mx-auto mb-2" />
              <p className="text-white text-2xl font-light">50+</p>
              <p className="text-white/40 text-xs">Pages of Content</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#f5f3ee] py-12 border-t border-[#e8e4dc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/logo.png" alt="Chiro2Aus" className="h-8 w-auto" />
              </div>
              <p className="text-xs text-[#5a6b62] leading-relaxed">
                Helping UK and European chiropractors navigate the journey to practicing in Australia. From CCEA exams to AHPRA registration — I've walked the path and I'm here to guide you.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#2d3436] uppercase tracking-wider mb-3">The Journey</h4>
              <ul className="space-y-2 text-xs text-[#5a6b62]">
                <li><button onClick={() => scrollTo('story')} className="hover:text-[#207a72]">My Story</button></li>
                <li><button onClick={() => scrollTo('ccea')} className="hover:text-[#207a72]">CCEA Exams</button></li>
                <li><button onClick={() => scrollTo('ahpra')} className="hover:text-[#207a72]">AHPRA Registration</button></li>
                <li><button onClick={() => scrollTo('jobs')} className="hover:text-[#207a72]">Finding a Job</button></li>
                <li><button onClick={() => scrollTo('faq')} className="hover:text-[#207a72]">FAQ</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#2d3436] uppercase tracking-wider mb-3">Guides</h4>
              <ul className="space-y-2 text-xs text-[#5a6b62]">
                <li><button onClick={() => scrollTo('guides')} className="hover:text-[#207a72]">Desktop Audit Guide — &pound;15</button></li>
                <li><button onClick={() => scrollTo('guides')} className="hover:text-[#207a72]">Get Registered Guide — &pound;15</button></li>
                <li><button onClick={() => scrollTo('guides')} className="hover:text-[#207a72] font-semibold text-[#207a72]">CCEA Study Guide — &pound;45</button></li>
                <li><button onClick={() => scrollTo('guides')} className="hover:text-[#207a72]">Complete Bundle — &pound;60</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#2d3436] uppercase tracking-wider mb-3">Connect</h4>
              <div className="flex gap-3">
                <a href="#" className="text-[#5a6b62] hover:text-[#207a72] transition-colors"><Instagram className="w-4 h-4" /></a>
                <a href="#" className="text-[#5a6b62] hover:text-[#207a72] transition-colors"><Linkedin className="w-4 h-4" /></a>
                <a href="#" className="text-[#5a6b62] hover:text-[#207a72] transition-colors"><Facebook className="w-4 h-4" /></a>
                <a href="#" className="text-[#5a6b62] hover:text-[#207a72] transition-colors"><Youtube className="w-4 h-4" /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-[#e8e4dc] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[10px] text-[#8a9a90]">Disclaimer: I have no association with the CCEA or AHPRA. This website provides general advice and personal experience only.</p>
            <div className="flex items-center gap-1 text-[10px] text-[#8a9a90]">
              <MapPin className="w-3 h-3" /> NSW, Australia
            </div>
          </div>
          <div className="text-center mt-6 text-[10px] text-[#8a9a90]">
            &copy; 2026 Chiro2Aus. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
