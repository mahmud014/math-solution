
import { StrategicInsight, User, MathSolution } from '../types';
import { DB_CONFIG } from '../config/dbConfig';

const MOCK_BLOGS = [
  { 
    id: 'b1', 
    title: 'How to Master Calculus in 30 Days', 
    bn: '৩০ দিনে ক্যালকুলাস শেখার সেরা উপায়', 
    author: 'Dr. Math', 
    date: 'Oct 28, 2024', 
    category: 'Study Tips',
    image: '📐',
    content: `Calculus is often seen as a monster by students. However, if you break it down into limits, derivatives, and integrals...`,
    bnContent: `ক্যালকুলাস অনেকের কাছে ভয়ের বিষয় হলেও এটি আসলে পরিবর্তনের একটি চমৎকার গাণিতিক ভাষা। যদি আপনি লিমিট, ডিফারেনশিয়েশন এবং ইন্টিগ্রেশনকে ধাপে ধাপে আয়ত্ত করেন...`
  },
  { 
    id: 'b2', 
    title: 'BUET Admission: Math Preparation Hacks', 
    bn: 'বুয়েট ভর্তি পরীক্ষা: গণিত প্রস্তুতির হ্যাকস', 
    author: 'Engr. S. Rahman', 
    date: 'Oct 25, 2024', 
    category: 'Admission',
    image: '🎓',
    content: `Engineering math requires speed and accuracy. Focus on concept-based learning rather than just memorizing formulas...`,
    bnContent: `ইঞ্জিনিয়ারিং ভর্তি পরীক্ষায় গণিত মানেই হলো গতির সাথে নির্ভুলতার খেলা। শুধুমাত্র সূত্র মুখস্থ না করে কনসেপ্টের গভীরে যাওয়ার চেষ্টা করুন...`
  },
  { 
    id: 'b3', 
    title: 'Top 10 Shortcuts for Trigonometry', 
    bn: 'ত্রিকোণমিতির সেরা ১০টি শর্টকাট টেকনিক', 
    author: 'Math Guru', 
    date: 'Oct 20, 2024', 
    category: 'Academic',
    image: '📏',
    content: `Trigonometry can be solved faster with specialized tricks. Learn how to eliminate options in MCQ exams...`,
    bnContent: `ত্রিকোণমিতির জটিল অংকগুলো খুব দ্রুত সমাধান করার জন্য কিছু বিশেষ ট্রিকস আছে। এমসিকিউ পরীক্ষায় অপশন এলিমিনেশন মেথড শিখুন...`
  },
  { 
    id: 'b4', 
    title: 'HSC Higher Math: Matrix Mastery', 
    bn: 'এইচএসসি উচ্চতর গণিত: ম্যাট্রিক্সে দক্ষতা', 
    author: 'Prof. J. Uddin', 
    date: 'Oct 15, 2024', 
    category: 'Academic',
    image: '📊',
    content: `Matrices and Determinants are scoring sections. Practice the properties of determinants to save time...`,
    bnContent: `ম্যাট্রিক্স এবং নির্ণায়ক থেকে অংক আসা মানেই নিশ্চিত নম্বর। নির্ণায়কের ধর্মগুলো ব্যবহার করে বড় সমাধান ছোট করার কৌশল আয়ত্ত করুন...`
  },
  { 
    id: 'b5', 
    title: 'Overcoming Math Anxiety', 
    bn: 'গণিত ভীতি জয় করার কার্যকর উপায়', 
    author: 'Psychologist M. Karim', 
    date: 'Oct 10, 2024', 
    category: 'Study Tips',
    image: '🧠',
    content: `Many students suffer from math anxiety. The key is consistent practice and positive reinforcement...`,
    bnContent: `গণিত ভীতি অনেক শিক্ষার্থীর স্বাভাবিক বিকাশে বাধা দেয়। প্রতিদিন অন্তত ৩০ মিনিট চর্চা এবং ছোট ছোট সাফল্যে আত্মবিশ্বাস বাড়ানোই এর মূল সমাধান...`
  }
];

const MOCK_NOTICES = [
  { 
    id: 'n1', 
    title: 'HSC 2025 Syllabus Update Released', 
    bn: 'এইচএসসি ২০২৫ সিলেবাসের নতুন আপডেট প্রকাশিত', 
    date: '29 Oct 2024', 
    type: 'Academic', 
    priority: 'High',
    content: 'The Ministry of Education has recently released a revised syllabus for HSC 2025 examinees. Please download the PDF for detailed changes.',
    bnContent: 'শিক্ষা মন্ত্রণালয় সম্প্রতি এইচএসসি ২০২৫ ব্যাচের জন্য একটি সংশোধিত সিলেবাস প্রকাশ করেছে। বিস্তারিত পরিবর্তনের জন্য পিডিএফ ডাউনলোড করুন।'
  },
  { 
    id: 'n2', 
    title: 'National Math Olympiad Registration Starts', 
    bn: 'জাতীয় গণিত অলিম্পিয়াড রেজিস্ট্রেশন শুরু', 
    date: '25 Oct 2024', 
    type: 'Event', 
    priority: 'Normal',
    content: 'Registration for the upcoming National Math Olympiad is now open for all students from Class 6 to 12.',
    bnContent: '৬ষ্ঠ থেকে দ্বাদশ শ্রেণীর সকল শিক্ষার্থীর জন্য আসন্ন জাতীয় গণিত অলিম্পিয়াডের রেজিস্ট্রেশন এখন উন্মুক্ত।'
  },
  { 
    id: 'n3', 
    title: 'System Maintenance: Server Upgrade', 
    bn: 'সিস্টেম মেইনটেন্যান্স: সার্ভার আপগ্রেড', 
    date: '20 Oct 2024', 
    type: 'Official', 
    priority: 'High',
    content: 'Our AI engine will be undergoing a scheduled maintenance on Oct 22 from 2 AM to 4 AM.',
    bnContent: 'আমাদের এআই ইঞ্জিন আগামী ২২শে অক্টোবর রাত ২টা থেকে ৪টা পর্যন্ত মেইনটেন্যান্সের কারণে বন্ধ থাকবে।'
  },
  { 
    id: 'n4', 
    title: 'New Chapter Added: Spherical Geometry', 
    bn: 'নতুন অধ্যায় যুক্ত: গোলীয় জ্যামিতি', 
    date: '15 Oct 2024', 
    type: 'Academic', 
    priority: 'Normal',
    content: 'We have added a comprehensive guide and AI solution bank for Spherical Geometry in the Admission section.',
    bnContent: 'অ্যাডমিশন সেকশনে গোলীয় জ্যামিতির ওপর পূর্ণাঙ্গ গাইড এবং এআই সল্যুশন ব্যাংক যুক্ত করা হয়েছে।'
  },
  { 
    id: 'n5', 
    title: 'Scholarship Winners 2024 Announced', 
    bn: '২০২৪ সালের স্কলারশিপ বিজয়ীদের তালিকা প্রকাশ', 
    date: '10 Oct 2024', 
    type: 'Official', 
    priority: 'Normal',
    content: 'The list of top performing students for the Math Solution BD annual scholarship is out.',
    bnContent: 'ম্যাথ সল্যুশন বিডি বার্ষিক স্কলারশিপের জন্য মনোনীত শীর্ষ শিক্ষার্থীদের তালিকা প্রকাশিত হয়েছে।'
  }
];

const MOCK_FAQS = [
  {
    id: 'q1',
    category: 'Solver',
    question: 'How accurate is the AI solver?',
    bnQuestion: 'এআই সলভার কতটা নির্ভুল?',
    answer: 'Our AI model is trained on millions of mathematical problems with a 99% accuracy rate...',
    bnAnswer: 'আমাদের এআই মডেলটি লক্ষ লক্ষ গাণিতিক সমস্যার উপর ট্রেইন করা হয়েছে যা ৯৯% নির্ভুল ফলাফল দেয়...'
  }
];

const MOCK_TUTORIALS = [
  {
    id: 't1',
    title: 'Getting Started: Your First Solution',
    bn: 'শুরু করা যাক: আপনার প্রথম সমাধান',
    duration: '2:45',
    thumbnail: '🎬',
    category: 'Basics',
    level: 'Beginner'
  },
  {
    id: 't2',
    title: 'Advanced OCR: Scanning Handwriting',
    bn: 'অ্যাডভান্সড OCR: হাতে লেখা অংক স্ক্যানিং',
    duration: '4:12',
    thumbnail: '✍️',
    category: 'Solver',
    level: 'Intermediate'
  }
];

const MOCK_DOCS = [
  {
    id: 'd1',
    section: 'Introduction',
    title: 'What is Math Solution BD?',
    bn: 'ম্যাথ সলুশন বিডি কী?',
    content: 'Math Solution BD is an AI-powered educational ecosystem designed for Bangladeshi students...',
    bnContent: 'ম্যাথ সলুশন বিডি হলো বাংলাদেশের শিক্ষার্থীদের জন্য একটি এআই-চালিত শিক্ষামূলক প্ল্যাটফর্ম...'
  }
];

const MOCK_FORMULAS = [
  { id: 'f1', title: 'Quadratic Equation', math: 'x = [-b ± √(b² - 4ac)] / 2a', category: 'Algebra' },
  { id: 'f2', title: 'Pythagorean Theorem', math: 'a² + b² = c²', category: 'Geometry' },
  { id: 'f3', title: 'Area of Circle', math: 'A = πr²', category: 'Geometry' },
  { id: 'f4', title: 'Derivative of xⁿ', math: 'd/dx(xⁿ) = nxⁿ⁻¹', category: 'Calculus' },
  { id: 'f5', title: 'Integration of xⁿ', math: '∫xⁿ dx = xⁿ⁺¹/(n+1) + C', category: 'Calculus' },
  { id: 'f6', title: 'Euler\'s Identity', math: 'eⁱπ + 1 = 0', category: 'Calculus' },
  { id: 'f7', title: 'Logarithm Base Change', math: 'log_b(x) = log_k(x) / log_k(b)', category: 'Algebra' },
  { id: 'f8', title: 'Binomial Theorem', math: '(a+b)ⁿ = ΣⁿCₖ aⁿ⁻ᵏbᵏ', category: 'Algebra' },
  { id: 'f9', title: 'Law of Sines', math: 'a/sinA = b/sinB = c/sinC', category: 'Trigonometry' },
  { id: 'f10', title: 'Law of Cosines', math: 'c² = a² + b² - 2ab cosC', category: 'Trigonometry' },
  { id: 'f11', title: 'Slope Intercept', math: 'y = mx + c', category: 'Algebra' },
  { id: 'f12', title: 'Midpoint Formula', math: '((x₁+x₂)/2, (y₁+y₂)/2)', category: 'Coordinate' },
  { id: 'f13', title: 'Distance Formula', math: 'd = √((x₂-x₁)² + (y₂-y₁)¹)', category: 'Coordinate' },
  { id: 'f14', title: 'Arithmetic Series Sum', math: 'Sₙ = n/2[2a + (n-1)d]', category: 'Algebra' },
  { id: 'f15', title: 'Geometric Series Sum', math: 'Sₙ = a(1-rⁿ)/(1-r)', category: 'Algebra' },
  { id: 'f16', title: 'Fundamental Identity', math: 'sin²θ + cos²θ = 1', category: 'Trigonometry' },
  { id: 'f17', title: 'Double Angle Sine', math: 'sin(2θ) = 2sinθcosθ', category: 'Trigonometry' },
  { id: 'f18', title: 'Double Angle Cosine', math: 'cos(2θ) = cos²θ - sin²θ', category: 'Trigonometry' },
  { id: 'f19', title: 'Integration of 1/x', math: '∫(1/x) dx = ln|x| + C', category: 'Calculus' },
  { id: 'f20', title: 'Product Rule', math: '(uv)\' = u\'v + uv\'', category: 'Calculus' }
];

const MOCK_COMMENTS = [
  { id: 'c1', user: 'Anika Rahman', text: 'This explanation is much better than our textbook!', date: '2 hours ago', rating: 5 }
];

export const dbService = {
  _getCollection(collectionName: string): any[] {
    const data = localStorage.getItem(`mongodb_${DB_CONFIG.databaseName}_${collectionName}`);
    return data ? JSON.parse(data) : [];
  },

  _insertInto(collectionName: string, item: any): void {
    const data = this._getCollection(collectionName);
    localStorage.setItem(`mongodb_${DB_CONFIG.databaseName}_${collectionName}`, JSON.stringify([item, ...data]));
  },

  getBlogs() { return MOCK_BLOGS; },
  getBlogById(id: string) { return MOCK_BLOGS.find(b => b.id === id); },
  getNotices() { return MOCK_NOTICES; },
  getNoticeById(id: string) { return MOCK_NOTICES.find(n => n.id === id); },
  getFaqs() { return MOCK_FAQS; },
  getTutorials() { return MOCK_TUTORIALS; },
  getDocs() { return MOCK_DOCS; },
  getFormulas() { return MOCK_FORMULAS; },
  getComments() { return MOCK_COMMENTS; },

  saveUser(user: User): void {
    this._insertInto(DB_CONFIG.collections.users, user);
  },

  getAllUsers(): User[] {
    return this._getCollection(DB_CONFIG.collections.users);
  },

  getAllInsights(): StrategicInsight[] {
    return this._getCollection(DB_CONFIG.collections.insights);
  },

  getInsightsForUser(user: User): StrategicInsight[] {
    const all = this.getAllInsights();
    if (user.role === 'ADMIN') return all;
    return all.filter(i => i.userId === user.id);
  },

  async saveInsight(insight: StrategicInsight): Promise<void> {
    this._insertInto(DB_CONFIG.collections.insights, insight);
  },

  deleteInsight(id: string): void {
    const existing = this._getCollection(DB_CONFIG.collections.insights);
    const filtered = existing.filter(i => i.id !== id);
    localStorage.setItem(`mongodb_${DB_CONFIG.databaseName}_${DB_CONFIG.collections.insights}`, JSON.stringify(filtered));
  }
};
