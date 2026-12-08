/**
 * CV MAKER — MASTER APPLICATION SCRIPT (V2.0)
 * Pure Vanilla JavaScript (ES6+), Zero external build requirements.
 * Features: 5 Templates, Bangladesh 15 Unis, Dark Mode, Profiles, ATS Checker, Cover Letter, QR Code, Drag & Drop
 */

// =============================================================================
// 1. DATA MODEL & STATE MANAGEMENT
// =============================================================================

const STORAGE_KEY = 'cv_maker_data_v2';
const PROFILES_KEY = 'cv_maker_profiles_v2';

const BANGLADESH_BOARDS = [
  'Dhaka',
  'Chattogram',
  'Cumilla',
  'Rajshahi',
  'Jashore',
  'Barishal',
  'Sylhet',
  'Dinajpur',
  'Mymensingh',
  'Madrasah',
  'Technical',
  'Other'
];

const SSC_HSC_GROUPS = [
  'Science',
  'Business Studies (Commerce)',
  'Humanities (Arts)',
  'Other'
];

// Default Initial State
const defaultState = {
  personal: {
    fullName: '',
    professionalTitle: '',
    photo: '',
    email: '',
    phone: '',
    address: '',
    cityCountry: 'Dhaka, Bangladesh',
    dob: '',
    gender: '',
    nationality: 'Bangladeshi',
    website: '',
    linkedin: '',
    github: '',
    objective: ''
  },
  education: [],
  experience: [],
  projects: [],
  skills: [],
  languages: [],
  awards: [],
  certifications: [],
  activities: [],
  interests: [],
  references: [],
  coverLetter: {
    recipientName: '',
    companyName: '',
    position: '',
    date: '',
    opening: '',
    body: '',
    closing: ''
  },
  settings: {
    darkMode: false,
    showQrCode: false
  },
  template: 'template-classic-teal'
};

// Application State
let appState = JSON.parse(JSON.stringify(defaultState));
let zoomScale = 1.0;
let deferredInstallPrompt = null;
let saveDebounceTimer = null;

// =============================================================================
// 2. SAMPLE DATA GENERATOR (REALISTIC BANGLADESH PROFILE)
// =============================================================================

const SAMPLE_AVATAR_SVG = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' width='200' height='200'><rect width='200' height='200' fill='%230f766e'/><circle cx='100' cy='75' r='42' fill='%23fde047'/><circle cx='100' cy='180' r='75' fill='%23042f2e'/><path d='M88 72a6 6 0 1 1-12 0 6 6 0 0 1 12 0zm48 0a6 6 0 1 1-12 0 6 6 0 0 1 12 0z' fill='%231e293b'/><path d='M90 92c5 5 15 5 20 0' stroke='%231e293b' stroke-width='4' stroke-linecap='round' fill='none'/><path d='M70 48c10-14 45-18 60 0-8-5-25-8-35-2-12 7-18 2-25 2z' fill='%231e293b'/></svg>";

const sampleResumeData = {
  personal: {
    fullName: "TANVIR AHMED",
    professionalTitle: "Software Engineer & Frontend Specialist",
    photo: SAMPLE_AVATAR_SVG,
    email: "tanvir.swe@gmail.com",
    phone: "+880 1712 345678",
    address: "Mirpur DOHS, Road 4",
    cityCountry: "Dhaka, Bangladesh",
    dob: "15 Oct 1999",
    gender: "Male",
    nationality: "Bangladeshi",
    website: "https://tanvir-dev.com",
    linkedin: "linkedin.com/in/tanvir-ahmed-swe",
    github: "github.com/tanvir-swe",
    objective: "Results-driven Software Engineer with a solid background in Computer Science and Software Engineering. Experienced in designing robust web applications, optimizing performance, and building intuitive user interfaces. Passionate about software architecture, clean code, and contributing to high-impact engineering teams in Bangladesh and globally."
  },
  education: [
    {
      id: "edu_1",
      level: "bachelor",
      universityId: "diu",
      customUniversity: "",
      departmentId: "diu-swe",
      customDepartment: "",
      degreeName: "B.Sc. in Software Engineering",
      customDegree: "",
      academicLevel: "Undergraduate",
      studentStatus: "Graduated",
      startYear: "2019",
      endYear: "2023",
      gpa: "3.88",
      scale: "4.00",
      details: "Major in Web & Distributed Systems. Dean's Honour List for 4 consecutive semesters. Led the DIU Software Project Showcase 2022."
    },
    {
      id: "edu_2",
      level: "hsc",
      college: "Dhaka City College",
      exam: "HSC",
      board: "Dhaka",
      customBoard: "",
      group: "Science",
      customGroup: "",
      passingYear: "2018",
      gpa: "5.00",
      scale: "5.00",
      achievements: "Higher Secondary Certificate with Golden GPA 5.00 in all subjects."
    },
    {
      id: "edu_3",
      level: "ssc",
      school: "Mirpur Govt. High School",
      exam: "SSC",
      board: "Dhaka",
      customBoard: "",
      group: "Science",
      customGroup: "",
      passingYear: "2016",
      gpa: "5.00",
      scale: "5.00",
      achievements: "Secondary School Certificate with GPA 5.00. National Junior Science Olympiad Participant."
    }
  ],
  experience: [
    {
      id: "exp_1",
      company: "Brain Station 23 Ltd.",
      title: "Software Engineer (Frontend)",
      employmentType: "Full-time",
      location: "Dhaka, Bangladesh",
      startDate: "Jan 2024",
      endDate: "",
      isCurrent: true,
      responsibilities: "Architected modern micro-frontend web interfaces serving 150K+ daily active users.\nRefactored state management workflows, reducing client bundle size by 28% and boosting Lighthouse performance score to 98/100.\nCollaborated directly with product managers and backend teams to implement secure GraphQL and RESTful APIs.\nConducted code reviews and mentored junior frontend interns on modern JavaScript standards and clean architecture."
    },
    {
      id: "exp_2",
      company: "Chaldal Limited",
      title: "Junior Web Developer",
      employmentType: "Full-time",
      location: "Dhaka, Bangladesh",
      startDate: "Mar 2023",
      endDate: "Dec 2023",
      isCurrent: false,
      responsibilities: "Developed responsive checkout and inventory management modules for Bangladesh's leading grocery e-commerce platform.\nImplemented progressive image optimization and client-side caching, cutting page load times by 40%.\nResolved critical cross-browser compatibility issues across Chrome, Safari, and mobile browsers."
    }
  ],
  projects: [
    {
      id: "proj_1",
      name: "BanglaPay — FinTech Payment Gateway UI",
      technologies: "JavaScript (ES6+), React, Tailwind CSS, WebSockets",
      url: "https://github.com/tanvir-swe/banglapay-core",
      duration: "2023",
      description: "A fast, accessible payment gateway dashboard with instant bKash, Nagad, and Rocket QR code invoice generation and transaction logs."
    },
    {
      id: "proj_2",
      name: "SmartHealth BD — Telemedicine & Diagnostic Portal",
      technologies: "Node.js, Express, MongoDB, Vanilla JS, WebRTC",
      url: "https://github.com/tanvir-swe/smarthealth-bd",
      duration: "2022",
      description: "Doctor appointment booking and digital prescription generator used by 12+ rural clinics across Dhaka and Chattogram."
    }
  ],
  skills: [
    "JavaScript (ES6+)",
    "HTML5 & Semantic CSS3",
    "React.js & Next.js",
    "Node.js & Express",
    "REST & GraphQL APIs",
    "TypeScript",
    "Tailwind CSS",
    "Git & GitHub CI/CD",
    "PostgreSQL & MongoDB",
    "Responsive Design",
    "PWA Architecture",
    "Performance Optimization"
  ],
  languages: [
    { id: "lang_1", name: "Bengali", proficiency: "Native / Bilingual" },
    { id: "lang_2", name: "English", proficiency: "Professional Working (IELTS 7.5)" }
  ],
  awards: [
    {
      id: "award_1",
      name: "Champion — National Hackathon on Smart Bangladesh",
      issuer: "ICT Division, Bangladesh",
      year: "2023",
      description: "Won 1st place among 120+ teams for developing an automated rural public service grievance portal."
    },
    {
      id: "award_2",
      name: "Dean's Excellence Award",
      issuer: "Daffodil International University",
      year: "2022",
      description: "Awarded for sustaining a 3.85+ CGPA and outstanding software engineering capstone research."
    }
  ],
  certifications: [
    {
      id: "cert_1",
      name: "Meta Certified Frontend Developer",
      issuer: "Meta / Coursera",
      year: "2023",
      url: "https://coursera.org/verify/professional-cert/meta-frontend"
    },
    {
      id: "cert_2",
      name: "AWS Certified Cloud Practitioner (CLF-C01)",
      issuer: "Amazon Web Services",
      year: "2023",
      url: "https://aws.amazon.com/verification"
    }
  ],
  activities: [
    {
      id: "act_1",
      role: "Vice President",
      organization: "DIU Computer & Programming Club (CPC)",
      duration: "2021 – 2022",
      description: "Organized 8 intra-university coding contests, 12 tech bootcamps, and mentored 400+ freshers in competitive programming."
    },
    {
      id: "act_2",
      role: "Volunteer Lead",
      organization: "Bangladesh Red Crescent Society",
      duration: "2020 – Present",
      description: "Coordinated emergency relief distributions and community digital literacy workshops."
    }
  ],
  interests: [
    "Competitive Programming",
    "Open Source Contribution",
    "UI/UX Interaction Design",
    "Chess & Strategy Games",
    "Tech Blogging"
  ],
  references: [
    {
      id: "ref_1",
      name: "Dr. Mohammad Anwar Hossain",
      title: "Professor & Head of Department",
      company: "Daffodil International University",
      email: "anwar.hossain@diu.edu.bd",
      phone: "+880 1912 345678",
      relationship: "Academic Supervisor"
    }
  ],
  coverLetter: {
    recipientName: "Hiring Manager",
    companyName: "Brain Station 23 Ltd.",
    position: "Software Engineer",
    date: "October 20, 2026",
    opening: "I am writing to express my strong interest in the Software Engineer position at Brain Station 23. With a B.Sc. in Software Engineering from Daffodil International University and hands-on experience building high-performance web applications, I am confident in my ability to make a significant contribution to your engineering team.",
    body: "During my tenure at Chaldal Limited and my current role at Brain Station 23, I have honed my skills in modern JavaScript development, React architecture, and performance optimization. I have successfully led frontend projects serving over 150,000 daily active users and achieved a Lighthouse performance score of 98/100 through strategic refactoring and caching strategies.\n\nMy academic background, combined with practical experience in both startup and enterprise environments, has equipped me with a strong understanding of software design patterns, clean code principles, and agile development practices.",
    closing: "I would welcome the opportunity to discuss how my skills and experience align with your team's goals. Thank you for considering my application, and I look forward to hearing from you."
  },
  settings: {
    darkMode: false,
    showQrCode: false
  },
  template: "template-classic-teal"
};

// =============================================================================
// 3. SVG ICONS REPOSITORY
// =============================================================================

const ICONS = {
  email: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  location: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  website: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
  github: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
  chevronUp: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><polyline points="18 15 12 9 6 15"/></svg>`,
  chevronDown: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`
};

// =============================================================================
// 4. INITIALIZATION
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  loadSavedState();
  bindPersonalFormEvents();
  bindTemplateSwitchers();
  bindNavigationEvents();
  bindToolbarActions();
  bindMobileTabs();
  bindMobileBottomBar();
  bindSectionChips();
  bindSectionStepNav();
  bindZoomControls();
  bindPhotoUpload();
  bindPwaInstallation();
  bindModals();
  bindDarkMode();
  bindProfileManager();
  bindAtsChecker();
  bindCoverLetter();
  bindQrCodeToggle();
  bindSectionCollapse();
  setupFieldValidation();

  renderAllSections();
  updateLivePreview();
  setupResponsivePreviewZoom();
  initDragAndDrop();

  window.addEventListener('resize', handleViewportResize);
}

function loadSavedState() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData) {
    try {
      const parsed = JSON.parse(savedData);
      appState = Object.assign({}, defaultState, parsed);
      populatePersonalFormFields();
      populateCoverLetterFields();
      showToast('Previous draft restored from local storage.', 'info');
    } catch (e) {
      console.warn('Could not parse saved draft:', e);
      appState = JSON.parse(JSON.stringify(defaultState));
    }
  } else {
    appState = JSON.parse(JSON.stringify(sampleResumeData));
    populatePersonalFormFields();
    populateCoverLetterFields();
    saveStateToStorage();
  }
}

function saveStateToStorage() {
  clearTimeout(saveDebounceTimer);
  saveDebounceTimer = setTimeout(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (err) {
      console.error('LocalStorage save error:', err);
      showToast('Warning: LocalStorage quota exceeded. Please use a smaller profile photo.', 'warning');
    }
  }, 350);
}

function populatePersonalFormFields() {
  const p = appState.personal;
  setVal('fullName', p.fullName);
  setVal('professionalTitle', p.professionalTitle);
  setVal('email', p.email);
  setVal('phone', p.phone);
  setVal('address', p.address);
  setVal('cityCountry', p.cityCountry);
  setVal('dob', p.dob);
  setVal('gender', p.gender);
  setVal('nationality', p.nationality);
  setVal('website', p.website);
  setVal('linkedin', p.linkedin);
  setVal('github', p.github);
  setVal('objective', p.objective);

  const previewImg = document.getElementById('photo-preview-img');
  const placeholder = document.getElementById('photo-placeholder');
  const btnRemove = document.getElementById('btn-remove-photo');
  if (p.photo && previewImg && placeholder && btnRemove) {
    previewImg.src = p.photo;
    previewImg.style.display = 'block';
    placeholder.style.display = 'none';
    btnRemove.style.display = 'inline-flex';
  } else if (previewImg && placeholder && btnRemove) {
    previewImg.src = '';
    previewImg.style.display = 'none';
    placeholder.style.display = 'flex';
    btnRemove.style.display = 'none';
  }

  if (appState.template) {
    setTemplateClass(appState.template);
  }
}

function renderAllSections() {
  populatePersonalFormFields();
  populateCoverLetterFields();
  renderEducationCards();
  renderExperienceCards();
  renderProjectCards();
  renderSkillTags();
  renderLanguageCards();
  renderAwardCards();
  renderCertCards();
  renderActivityCards();
  renderInterestTags();
  renderReferenceCards();
}

function setVal(id, value) {
  const el = document.getElementById(id);
  if (el) el.value = value || '';
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

// =============================================================================
// 5. PERSONAL INFORMATION EVENT BINDINGS
// =============================================================================

function bindPersonalFormEvents() {
  const fields = [
    'fullName', 'professionalTitle', 'email', 'phone', 'address',
    'cityCountry', 'dob', 'gender', 'nationality', 'website',
    'linkedin', 'github', 'objective'
  ];

  fields.forEach(fieldId => {
    const el = document.getElementById(fieldId);
    if (el) {
      el.addEventListener('input', () => {
        appState.personal[fieldId] = el.value;
        saveStateToStorage();
        updateLivePreview();
      });
    }
  });
}

function bindPhotoUpload() {
  const photoInput = document.getElementById('profile-photo-input');
  const previewImg = document.getElementById('photo-preview-img');
  const placeholder = document.getElementById('photo-placeholder');
  const btnRemove = document.getElementById('btn-remove-photo');

  if (photoInput) {
    photoInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      if (!file.type.match('image.*')) {
        showToast('Please select a valid image file (JPG, PNG, WebP).', 'danger');
        return;
      }

      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        compressImage(loadEvt.target.result, 400, 400, (compressedDataUrl) => {
          appState.personal.photo = compressedDataUrl;
          if (previewImg && placeholder && btnRemove) {
            previewImg.src = compressedDataUrl;
            previewImg.style.display = 'block';
            placeholder.style.display = 'none';
            btnRemove.style.display = 'inline-flex';
          }
          saveStateToStorage();
          updateLivePreview();
          showToast('Profile photo updated!', 'success');
        });
      };
      reader.readAsDataURL(file);
    });
  }

  if (btnRemove) {
    btnRemove.addEventListener('click', () => {
      appState.personal.photo = '';
      if (photoInput) photoInput.value = '';
      if (previewImg) {
        previewImg.src = '';
        previewImg.style.display = 'none';
      }
      if (placeholder) placeholder.style.display = 'flex';
      btnRemove.style.display = 'none';
      saveStateToStorage();
      updateLivePreview();
      showToast('Profile photo removed.', 'info');
    });
  }
}

function compressImage(base64Str, maxWidth, maxHeight, callback) {
  const img = new Image();
  img.src = base64Str;
  img.onload = () => {
    let width = img.width;
    let height = img.height;

    if (width > height) {
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
    } else {
      if (height > maxHeight) {
        width = Math.round((width * maxHeight) / height);
        height = maxHeight;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);
    callback(canvas.toDataURL('image/jpeg', 0.88));
  };
  img.onerror = () => {
    callback(base64Str);
  };
}

// =============================================================================
// 6. BANGLADESH-SPECIFIC EDUCATION SYSTEM
// =============================================================================

function bindToolbarActions() {
  const btnAddEdu = document.getElementById('btn-add-education');
  if (btnAddEdu) {
    btnAddEdu.addEventListener('click', () => {
      const newEdu = {
        id: 'edu_' + Date.now(),
        level: 'bachelor',
        universityId: 'diu',
        customUniversity: '',
        departmentId: 'diu-swe',
        customDepartment: '',
        degreeName: 'B.Sc. in Software Engineering',
        customDegree: '',
        academicLevel: 'Undergraduate',
        studentStatus: 'Currently Studying',
        startYear: new Date().getFullYear().toString(),
        endYear: '',
        gpa: '',
        scale: '4.00',
        details: ''
      };
      appState.education.unshift(newEdu);
      saveStateToStorage();
      renderEducationCards();
      updateLivePreview();
      showToast('Education record added.', 'success');
    });
  }

  const btnAddExp = document.getElementById('btn-add-experience');
  if (btnAddExp) {
    btnAddExp.addEventListener('click', () => {
      const newExp = {
        id: 'exp_' + Date.now(),
        company: '',
        title: '',
        employmentType: 'Full-time',
        location: 'Dhaka, Bangladesh',
        startDate: '',
        endDate: '',
        isCurrent: false,
        responsibilities: ''
      };
      appState.experience.unshift(newExp);
      saveStateToStorage();
      renderExperienceCards();
      updateLivePreview();
      showToast('Experience record added.', 'success');
    });
  }

  const btnAddProj = document.getElementById('btn-add-project');
  if (btnAddProj) {
    btnAddProj.addEventListener('click', () => {
      const newProj = {
        id: 'proj_' + Date.now(),
        name: '',
        technologies: '',
        url: '',
        duration: '',
        description: ''
      };
      appState.projects.unshift(newProj);
      saveStateToStorage();
      renderProjectCards();
      updateLivePreview();
      showToast('Project record added.', 'success');
    });
  }

  const btnAddSkill = document.getElementById('btn-add-skill');
  const skillInput = document.getElementById('skill-text-input');
  if (btnAddSkill && skillInput) {
    const handleAddSkill = () => {
      const val = skillInput.value.trim();
      if (val && !appState.skills.includes(val)) {
        appState.skills.push(val);
        skillInput.value = '';
        saveStateToStorage();
        renderSkillTags();
        updateLivePreview();
      }
    };
    btnAddSkill.addEventListener('click', handleAddSkill);
    skillInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAddSkill();
      }
    });
  }

  const btnAddInterest = document.getElementById('btn-add-interest');
  const interestInput = document.getElementById('interest-text-input');
  if (btnAddInterest && interestInput) {
    const handleAddInterest = () => {
      const val = interestInput.value.trim();
      if (val && !appState.interests.includes(val)) {
        appState.interests.push(val);
        interestInput.value = '';
        saveStateToStorage();
        renderInterestTags();
        updateLivePreview();
      }
    };
    btnAddInterest.addEventListener('click', handleAddInterest);
    interestInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAddInterest();
      }
    });
  }

  const btnAddLang = document.getElementById('btn-add-language');
  if (btnAddLang) {
    btnAddLang.addEventListener('click', () => {
      appState.languages.push({
        id: 'lang_' + Date.now(),
        name: '',
        proficiency: 'Professional Working'
      });
      saveStateToStorage();
      renderLanguageCards();
      updateLivePreview();
    });
  }

  const btnAddAward = document.getElementById('btn-add-award');
  if (btnAddAward) {
    btnAddAward.addEventListener('click', () => {
      appState.awards.push({
        id: 'award_' + Date.now(),
        name: '',
        issuer: '',
        year: '',
        description: ''
      });
      saveStateToStorage();
      renderAwardCards();
      updateLivePreview();
    });
  }

  const btnAddCert = document.getElementById('btn-add-cert');
  if (btnAddCert) {
    btnAddCert.addEventListener('click', () => {
      appState.certifications.push({
        id: 'cert_' + Date.now(),
        name: '',
        issuer: '',
        year: '',
        url: ''
      });
      saveStateToStorage();
      renderCertCards();
      updateLivePreview();
    });
  }

  const btnAddActivity = document.getElementById('btn-add-activity');
  if (btnAddActivity) {
    btnAddActivity.addEventListener('click', () => {
      appState.activities.push({
        id: 'act_' + Date.now(),
        role: '',
        organization: '',
        duration: '',
        description: ''
      });
      saveStateToStorage();
      renderActivityCards();
      updateLivePreview();
    });
  }

  const btnAddRef = document.getElementById('btn-add-reference');
  if (btnAddRef) {
    btnAddRef.addEventListener('click', () => {
      if (!appState.references) appState.references = [];
      appState.references.push({
        id: 'ref_' + Date.now(),
        name: '',
        title: '',
        company: '',
        email: '',
        phone: '',
        relationship: ''
      });
      saveStateToStorage();
      renderReferenceCards();
      updateLivePreview();
      showToast('Reference added.', 'success');
    });
  }

  const loadSample = () => {
    appState = JSON.parse(JSON.stringify(sampleResumeData));
    populatePersonalFormFields();
    populateCoverLetterFields();
    renderAllSections();
    saveStateToStorage();
    updateLivePreview();
    showToast('Sample Bangladesh resume data loaded successfully!', 'success');
  };

  const btnSampleToolbar = document.getElementById('btn-load-sample');
  const btnSampleHero = document.getElementById('btn-load-sample-hero');
  if (btnSampleToolbar) btnSampleToolbar.addEventListener('click', loadSample);
  if (btnSampleHero) btnSampleHero.addEventListener('click', loadSample);

  const btnExport = document.getElementById('btn-export-json');
  if (btnExport) {
    btnExport.addEventListener('click', () => {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(appState, null, 2));
      const downloadAnchor = document.createElement('a');
      const filename = (sanitizeFilename(appState.personal.fullName) || 'CV_Maker') + '_Backup.json';
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', filename);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast('JSON backup exported to your PC.', 'success');
    });
  }

  const importInput = document.getElementById('import-json-input');
  if (importInput) {
    importInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (readEvt) => {
        try {
          const parsed = JSON.parse(readEvt.target.result);
          if (parsed && typeof parsed === 'object') {
            appState = Object.assign({}, defaultState, parsed);
            renderAllSections();
            saveStateToStorage();
            updateLivePreview();
            showToast('JSON backup restored successfully!', 'success');
          }
        } catch (err) {
          showToast('Invalid JSON file format.', 'danger');
        }
      };
      reader.readAsText(file);
    });
  }

  const btnClearAll = document.getElementById('btn-clear-all');
  const clearModal = document.getElementById('clear-confirm-modal');
  const btnConfirmClear = document.getElementById('btn-confirm-clear');
  const btnCancelClear = document.getElementById('btn-cancel-clear');
  const btnCloseClear = document.getElementById('btn-close-clear-modal');

  if (btnClearAll && clearModal) {
    btnClearAll.addEventListener('click', () => {
      clearModal.style.display = 'flex';
    });
  }

  const hideClearModal = () => {
    if (clearModal) clearModal.style.display = 'none';
  };

  if (btnCancelClear) btnCancelClear.addEventListener('click', hideClearModal);
  if (btnCloseClear) btnCloseClear.addEventListener('click', hideClearModal);

  if (btnConfirmClear) {
    btnConfirmClear.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      appState = JSON.parse(JSON.stringify(defaultState));
      renderAllSections();
      updateLivePreview();
      hideClearModal();
      showToast('All resume data cleared.', 'info');
    });
  }

  const btnQuickDownload = document.getElementById('btn-quick-download');
  const btnDownloadPdf = document.getElementById('btn-download-pdf');
  const btnPrint = document.getElementById('btn-print-preview');

  if (btnQuickDownload) btnQuickDownload.addEventListener('click', generatePdf);
  if (btnDownloadPdf) btnDownloadPdf.addEventListener('click', generatePdf);
  if (btnPrint) {
    btnPrint.addEventListener('click', () => {
      window.print();
    });
  }
}

function renderEducationCards() {
  const container = document.getElementById('education-items-list');
  if (!container) return;

  if (appState.education.length === 0) {
    container.innerHTML = `
      <div class="empty-state-card" style="text-align:center; padding: 1.5rem; background: var(--slate-100); border-radius: 8px;">
        <p class="text-muted" style="margin-bottom:0.5rem;">No education records added yet.</p>
        <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('btn-add-education').click();">
          + Add Your First Education Record
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = '';
  appState.education.forEach((edu, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-item-card';
    card.id = `edu_card_${edu.id}`;

    const isFirst = index === 0;
    const isLast = index === appState.education.length - 1;

    card.innerHTML = `
      <div class="card-top-bar">
        <span class="card-title-preview">#${index + 1} — ${getEducationTitlePreview(edu)}</span>
        <div class="card-actions-group">
          <button type="button" class="icon-btn" title="Move Up" ${isFirst ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''} onclick="moveArrayItem('education', ${index}, -1)">${ICONS.chevronUp}</button>
          <button type="button" class="icon-btn" title="Move Down" ${isLast ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''} onclick="moveArrayItem('education', ${index}, 1)">${ICONS.chevronDown}</button>
          <button type="button" class="icon-btn danger" title="Remove" onclick="removeArrayItem('education', ${index})">${ICONS.trash}</button>
        </div>
      </div>
      <div class="card-body">
        <div class="form-group">
          <label class="form-label">Education Level</label>
          <select class="form-select edu-level-select" onchange="handleEducationLevelChange('${edu.id}', this.value)">
            <option value="bachelor" ${edu.level === 'bachelor' ? 'selected' : ''}>Bachelor's Degree / Honours</option>
            <option value="master" ${edu.level === 'master' ? 'selected' : ''}>Master's Degree</option>
            <option value="doctoral" ${edu.level === 'doctoral' ? 'selected' : ''}>Doctoral Degree (Ph.D.)</option>
            <option value="diploma" ${edu.level === 'diploma' ? 'selected' : ''}>Diploma in Engineering</option>
            <option value="hsc" ${edu.level === 'hsc' ? 'selected' : ''}>Higher Secondary / College (HSC / A-Level)</option>
            <option value="ssc" ${edu.level === 'ssc' ? 'selected' : ''}>Secondary School (SSC / O-Level)</option>
            <option value="other" ${edu.level === 'other' ? 'selected' : ''}>Other</option>
          </select>
        </div>
        <div id="edu_fields_${edu.id}">
          ${renderConditionalEducationFields(edu)}
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

function getEducationTitlePreview(edu) {
  if (edu.level === 'ssc') return `SSC — ${edu.school || 'School'}`;
  if (edu.level === 'hsc') return `HSC — ${edu.college || 'College'}`;
  if (edu.level === 'diploma') return `Diploma — ${edu.institute || 'Polytechnic'}`;
  return edu.degreeName || (edu.level.toUpperCase() + ' Degree');
}

function renderConditionalEducationFields(edu) {
  if (edu.level === 'ssc') {
    return `
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">School Name <span class="required-star">*</span></label>
          <input type="text" class="form-input" value="${escapeHtml(edu.school || '')}" placeholder="e.g. Mirpur Govt. High School" oninput="updateEduProp('${edu.id}', 'school', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Examination</label>
          <select class="form-select" onchange="updateEduProp('${edu.id}', 'exam', this.value)">
            <option value="SSC" ${edu.exam === 'SSC' ? 'selected' : ''}>SSC</option>
            <option value="Dakhil" ${edu.exam === 'Dakhil' ? 'selected' : ''}>Dakhil</option>
            <option value="O-Level" ${edu.exam === 'O-Level' ? 'selected' : ''}>O-Level</option>
            <option value="Other" ${edu.exam === 'Other' ? 'selected' : ''}>Other</option>
          </select>
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Education Board</label>
          <select class="form-select" onchange="handleBoardChange('${edu.id}', this.value)">
            ${BANGLADESH_BOARDS.map(b => `<option value="${b}" ${edu.board === b ? 'selected' : ''}>${b}</option>`).join('')}
          </select>
          ${edu.board === 'Other' ? `
            <input type="text" class="form-input" style="margin-top:6px;" value="${escapeHtml(edu.customBoard || '')}" placeholder="Enter Custom Board Name" oninput="updateEduProp('${edu.id}', 'customBoard', this.value)">
          ` : ''}
        </div>
        <div class="form-group">
          <label class="form-label">Group</label>
          <select class="form-select" onchange="handleGroupChange('${edu.id}', this.value)">
            ${SSC_HSC_GROUPS.map(g => `<option value="${g}" ${edu.group === g ? 'selected' : ''}>${g}</option>`).join('')}
          </select>
          ${edu.group === 'Other' ? `
            <input type="text" class="form-input" style="margin-top:6px;" value="${escapeHtml(edu.customGroup || '')}" placeholder="Enter Custom Group" oninput="updateEduProp('${edu.id}', 'customGroup', this.value)">
          ` : ''}
        </div>
      </div>
      <div class="form-grid-3">
        <div class="form-group">
          <label class="form-label">Passing Year</label>
          <input type="text" class="form-input" value="${escapeHtml(edu.passingYear || '')}" placeholder="e.g. 2018" oninput="updateEduProp('${edu.id}', 'passingYear', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">GPA / Result</label>
          <input type="text" class="form-input" value="${escapeHtml(edu.gpa || '')}" placeholder="e.g. 5.00" oninput="updateEduProp('${edu.id}', 'gpa', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Grading Scale</label>
          <input type="text" class="form-input" value="${escapeHtml(edu.scale || '5.00')}" placeholder="e.g. 5.00" oninput="updateEduProp('${edu.id}', 'scale', this.value)">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Optional Achievements / Highlights</label>
        <input type="text" class="form-input" value="${escapeHtml(edu.achievements || '')}" placeholder="e.g. Golden GPA 5.00, Science Club Member" oninput="updateEduProp('${edu.id}', 'achievements', this.value)">
      </div>
    `;
  }

  if (edu.level === 'hsc') {
    return `
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">College Name <span class="required-star">*</span></label>
          <input type="text" class="form-input" value="${escapeHtml(edu.college || '')}" placeholder="e.g. Dhaka City College" oninput="updateEduProp('${edu.id}', 'college', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Examination</label>
          <select class="form-select" onchange="updateEduProp('${edu.id}', 'exam', this.value)">
            <option value="HSC" ${edu.exam === 'HSC' ? 'selected' : ''}>HSC</option>
            <option value="Alim" ${edu.exam === 'Alim' ? 'selected' : ''}>Alim</option>
            <option value="A-Level" ${edu.exam === 'A-Level' ? 'selected' : ''}>A-Level</option>
            <option value="Other" ${edu.exam === 'Other' ? 'selected' : ''}>Other</option>
          </select>
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Education Board</label>
          <select class="form-select" onchange="handleBoardChange('${edu.id}', this.value)">
            ${BANGLADESH_BOARDS.map(b => `<option value="${b}" ${edu.board === b ? 'selected' : ''}>${b}</option>`).join('')}
          </select>
          ${edu.board === 'Other' ? `
            <input type="text" class="form-input" style="margin-top:6px;" value="${escapeHtml(edu.customBoard || '')}" placeholder="Enter Custom Board Name" oninput="updateEduProp('${edu.id}', 'customBoard', this.value)">
          ` : ''}
        </div>
        <div class="form-group">
          <label class="form-label">Group</label>
          <select class="form-select" onchange="handleGroupChange('${edu.id}', this.value)">
            ${SSC_HSC_GROUPS.map(g => `<option value="${g}" ${edu.group === g ? 'selected' : ''}>${g}</option>`).join('')}
          </select>
          ${edu.group === 'Other' ? `
            <input type="text" class="form-input" style="margin-top:6px;" value="${escapeHtml(edu.customGroup || '')}" placeholder="Enter Custom Group" oninput="updateEduProp('${edu.id}', 'customGroup', this.value)">
          ` : ''}
        </div>
      </div>
      <div class="form-grid-3">
        <div class="form-group">
          <label class="form-label">Passing Year</label>
          <input type="text" class="form-input" value="${escapeHtml(edu.passingYear || '')}" placeholder="e.g. 2020" oninput="updateEduProp('${edu.id}', 'passingYear', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">GPA / Result</label>
          <input type="text" class="form-input" value="${escapeHtml(edu.gpa || '')}" placeholder="e.g. 5.00" oninput="updateEduProp('${edu.id}', 'gpa', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Grading Scale</label>
          <input type="text" class="form-input" value="${escapeHtml(edu.scale || '5.00')}" placeholder="e.g. 5.00" oninput="updateEduProp('${edu.id}', 'scale', this.value)">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Optional Achievements / Highlights</label>
        <input type="text" class="form-input" value="${escapeHtml(edu.achievements || '')}" placeholder="e.g. Higher Secondary Certificate with Golden GPA 5.00" oninput="updateEduProp('${edu.id}', 'achievements', this.value)">
      </div>
    `;
  }

  if (edu.level === 'diploma') {
    return `
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Polytechnic / Institute Name <span class="required-star">*</span></label>
          <input type="text" class="form-input" value="${escapeHtml(edu.institute || '')}" placeholder="e.g. Dhaka Polytechnic Institute" oninput="updateEduProp('${edu.id}', 'institute', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Board</label>
          <select class="form-select" onchange="updateEduProp('${edu.id}', 'board', this.value)">
            <option value="Bangladesh Technical Education Board (BTEB)" ${edu.board?.includes('BTEB') ? 'selected' : ''}>Bangladesh Technical Education Board (BTEB)</option>
            <option value="Other" ${edu.board === 'Other' ? 'selected' : ''}>Other</option>
          </select>
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Technology / Department <span class="required-star">*</span></label>
          <input type="text" class="form-input" value="${escapeHtml(edu.technology || '')}" placeholder="e.g. Computer Technology / Electrical" oninput="updateEduProp('${edu.id}', 'technology', this.value)">
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Passing Year</label>
            <input type="text" class="form-input" value="${escapeHtml(edu.passingYear || '')}" placeholder="e.g. 2021" oninput="updateEduProp('${edu.id}', 'passingYear', this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">CGPA / Result</label>
            <input type="text" class="form-input" value="${escapeHtml(edu.gpa || '')}" placeholder="e.g. 3.85" oninput="updateEduProp('${edu.id}', 'gpa', this.value)">
          </div>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Optional Description / Projects</label>
        <input type="text" class="form-input" value="${escapeHtml(edu.details || '')}" placeholder="e.g. Final Year Embedded IoT System Capstone" oninput="updateEduProp('${edu.id}', 'details', this.value)">
      </div>
    `;
  }

  const universities = window.UNIVERSITIES_DATA || [];
  const selectedUni = universities.find(u => u.id === edu.universityId);
  const departments = selectedUni ? selectedUni.departments : [];
  const selectedDept = departments.find(d => d.id === edu.departmentId);
  const programs = selectedDept ? selectedDept.programs : [];

  return `
    <div class="form-grid-2">
      <div class="form-group">
        <label class="form-label">University Name <span class="required-star">*</span></label>
        <select class="form-select" onchange="handleUniversityChange('${edu.id}', this.value)">
          <option value="">-- Select University --</option>
          ${universities.map(u => `
            <option value="${u.id}" ${edu.universityId === u.id ? 'selected' : ''}>
              ${u.name} (${u.shortName})
            </option>
          `).join('')}
          <option value="other" ${edu.universityId === 'other' ? 'selected' : ''}>Other / Custom University</option>
        </select>
        ${edu.universityId === 'other' ? `
          <input type="text" class="form-input" style="margin-top:6px;" value="${escapeHtml(edu.customUniversity || '')}" placeholder="Enter Full University Name" oninput="updateEduProp('${edu.id}', 'customUniversity', this.value)">
        ` : ''}
      </div>

      <div class="form-group">
        <label class="form-label">Department / Major <span class="required-star">*</span></label>
        ${edu.universityId === 'other' ? `
          <input type="text" class="form-input" value="${escapeHtml(edu.customDepartment || '')}" placeholder="Enter Department Name" oninput="updateEduProp('${edu.id}', 'customDepartment', this.value)">
        ` : `
          <select class="form-select" onchange="handleDepartmentChange('${edu.id}', this.value)">
            <option value="">-- Select Department --</option>
            ${departments.map(d => `
              <option value="${d.id}" ${edu.departmentId === d.id ? 'selected' : ''}>${d.name}</option>
            `).join('')}
            <option value="other" ${edu.departmentId === 'other' ? 'selected' : ''}>Department not listed / Other</option>
          </select>
          ${edu.departmentId === 'other' ? `
            <input type="text" class="form-input" style="margin-top:6px;" value="${escapeHtml(edu.customDepartment || '')}" placeholder="Enter Custom Department Name" oninput="updateEduProp('${edu.id}', 'customDepartment', this.value)">
          ` : ''}
        `}
      </div>
    </div>

    <div class="form-grid-2">
      <div class="form-group">
        <label class="form-label">Degree / Program <span class="required-star">*</span></label>
        ${(edu.universityId === 'other' || edu.departmentId === 'other') ? `
          <input type="text" class="form-input" value="${escapeHtml(edu.customDegree || edu.degreeName || '')}" placeholder="e.g. B.Sc. in Software Engineering" oninput="handleCustomDegreeInput('${edu.id}', this.value)">
        ` : `
          <select class="form-select" onchange="handleDegreeChange('${edu.id}', this.value)">
            <option value="">-- Select Program / Degree --</option>
            ${programs.map(p => `
              <option value="${p.degreeName}" ${edu.degreeName === p.degreeName ? 'selected' : ''}>
                ${p.degreeName} (${p.academicLevel})
              </option>
            `).join('')}
            <option value="other" ${edu.degreeName === 'other' || (!programs.some(p => p.degreeName === edu.degreeName) && edu.customDegree) ? 'selected' : ''}>Degree not listed / Custom Degree</option>
          </select>
          ${(edu.degreeName === 'other' || (!programs.some(p => p.degreeName === edu.degreeName) && edu.customDegree)) ? `
            <input type="text" class="form-input" style="margin-top:6px;" value="${escapeHtml(edu.customDegree || '')}" placeholder="Enter Custom Degree Title" oninput="updateEduProp('${edu.id}', 'customDegree', this.value)">
          ` : ''}
        `}
      </div>

      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Academic Level</label>
          <select class="form-select" onchange="updateEduProp('${edu.id}', 'academicLevel', this.value)">
            <option value="Undergraduate" ${edu.academicLevel === 'Undergraduate' ? 'selected' : ''}>Undergraduate</option>
            <option value="Postgraduate" ${edu.academicLevel === 'Postgraduate' ? 'selected' : ''}>Postgraduate</option>
            <option value="Doctoral" ${edu.academicLevel === 'Doctoral' ? 'selected' : ''}>Doctoral</option>
            <option value="Other" ${edu.academicLevel === 'Other' ? 'selected' : ''}>Other</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Student Status</label>
          <select class="form-select" onchange="handleStudentStatusChange('${edu.id}', this.value)">
            <option value="Graduated" ${edu.studentStatus === 'Graduated' ? 'selected' : ''}>Graduated</option>
            <option value="Currently Studying" ${edu.studentStatus === 'Currently Studying' ? 'selected' : ''}>Currently Studying</option>
          </select>
        </div>
      </div>
    </div>

    <div class="form-grid-3">
      <div class="form-group">
        <label class="form-label">Start Year</label>
        <input type="text" class="form-input" value="${escapeHtml(edu.startYear || '')}" placeholder="e.g. 2019" oninput="updateEduProp('${edu.id}', 'startYear', this.value)">
      </div>
      <div class="form-group">
        <label class="form-label">${edu.studentStatus === 'Currently Studying' ? 'Expected Graduation' : 'Graduation Year'}</label>
        <input type="text" class="form-input" value="${escapeHtml(edu.endYear || '')}" placeholder="e.g. 2023" oninput="updateEduProp('${edu.id}', 'endYear', this.value)">
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">CGPA / GPA</label>
          <input type="text" class="form-input" value="${escapeHtml(edu.gpa || '')}" placeholder="e.g. 3.85" oninput="updateEduProp('${edu.id}', 'gpa', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Scale</label>
          <input type="text" class="form-input" value="${escapeHtml(edu.scale || '4.00')}" placeholder="4.00" oninput="updateEduProp('${edu.id}', 'scale', this.value)">
        </div>
      </div>
    </div>

    <div class="form-group">
      <label class="form-label">Thesis, Capstone Project, or Key Achievements <span class="text-muted">(Optional)</span></label>
      <textarea class="form-textarea" rows="2" placeholder="e.g. Major in Software Systems. Dean's Honour List for 4 consecutive semesters." oninput="updateEduProp('${edu.id}', 'details', this.value)">${escapeHtml(edu.details || '')}</textarea>
    </div>
  `;
}

window.handleEducationLevelChange = function(eduId, newLevel) {
  const item = appState.education.find(e => e.id === eduId);
  if (!item) return;

  item.level = newLevel;
  if (newLevel === 'ssc' || newLevel === 'hsc') {
    item.exam = item.exam || (newLevel === 'ssc' ? 'SSC' : 'HSC');
    item.board = item.board || 'Dhaka';
    item.group = item.group || 'Science';
    item.scale = '5.00';
  } else if (newLevel === 'diploma') {
    item.board = 'Bangladesh Technical Education Board (BTEB)';
    item.scale = '4.00';
  } else {
    item.universityId = item.universityId || 'diu';
    item.academicLevel = item.academicLevel || 'Undergraduate';
    item.scale = '4.00';
  }

  saveStateToStorage();
  renderEducationCards();
  updateLivePreview();
};

window.handleUniversityChange = function(eduId, newUniId) {
  const item = appState.education.find(e => e.id === eduId);
  if (!item) return;

  item.universityId = newUniId;
  item.departmentId = '';
  item.customDepartment = '';
  item.degreeName = '';
  item.customDegree = '';

  const universities = window.UNIVERSITIES_DATA || [];
  const uni = universities.find(u => u.id === newUniId);
  if (uni && uni.departments.length > 0) {
    item.departmentId = uni.departments[0].id;
    if (uni.departments[0].programs.length > 0) {
      item.degreeName = uni.departments[0].programs[0].degreeName;
      item.academicLevel = uni.departments[0].programs[0].academicLevel;
    }
  }

  saveStateToStorage();
  renderEducationCards();
  updateLivePreview();
};

window.handleDepartmentChange = function(eduId, newDeptId) {
  const item = appState.education.find(e => e.id === eduId);
  if (!item) return;

  item.departmentId = newDeptId;
  item.degreeName = '';
  item.customDegree = '';

  const universities = window.UNIVERSITIES_DATA || [];
  const uni = universities.find(u => u.id === item.universityId);
  if (uni) {
    const dept = uni.departments.find(d => d.id === newDeptId);
    if (dept && dept.programs.length > 0) {
      item.degreeName = dept.programs[0].degreeName;
      item.academicLevel = dept.programs[0].academicLevel;
    }
  }

  saveStateToStorage();
  renderEducationCards();
  updateLivePreview();
};

window.handleDegreeChange = function(eduId, newDegreeVal) {
  const item = appState.education.find(e => e.id === eduId);
  if (!item) return;

  if (newDegreeVal === 'other') {
    item.degreeName = 'other';
  } else {
    item.degreeName = newDegreeVal;
    item.customDegree = '';

    const universities = window.UNIVERSITIES_DATA || [];
    const uni = universities.find(u => u.id === item.universityId);
    if (uni) {
      const dept = uni.departments.find(d => d.id === item.departmentId);
      if (dept) {
        const prog = dept.programs.find(p => p.degreeName === newDegreeVal);
        if (prog) {
          item.academicLevel = prog.academicLevel;
        }
      }
    }
  }

  saveStateToStorage();
  renderEducationCards();
  updateLivePreview();
};

window.handleCustomDegreeInput = function(eduId, val) {
  const item = appState.education.find(e => e.id === eduId);
  if (!item) return;
  item.degreeName = val;
  item.customDegree = val;
  saveStateToStorage();
  updateLivePreview();
};

window.handleBoardChange = function(eduId, val) {
  const item = appState.education.find(e => e.id === eduId);
  if (!item) return;
  item.board = val;
  if (val !== 'Other') item.customBoard = '';
  saveStateToStorage();
  renderEducationCards();
  updateLivePreview();
};

window.handleGroupChange = function(eduId, val) {
  const item = appState.education.find(e => e.id === eduId);
  if (!item) return;
  item.group = val;
  if (val !== 'Other') item.customGroup = '';
  saveStateToStorage();
  renderEducationCards();
  updateLivePreview();
};

window.handleStudentStatusChange = function(eduId, val) {
  const item = appState.education.find(e => e.id === eduId);
  if (!item) return;
  item.studentStatus = val;
  saveStateToStorage();
  renderEducationCards();
  updateLivePreview();
};

window.updateEduProp = function(eduId, prop, val) {
  const item = appState.education.find(e => e.id === eduId);
  if (!item) return;
  item[prop] = val;
  saveStateToStorage();
  updateLivePreview();
};

// =============================================================================
// 7. EXPERIENCE, PROJECTS, SKILLS & OTHER SECTIONS
// =============================================================================

function renderExperienceCards() {
  const container = document.getElementById('experience-items-list');
  if (!container) return;

  if (appState.experience.length === 0) {
    container.innerHTML = `
      <div class="empty-state-card" style="text-align:center; padding: 1.25rem; background: var(--slate-100); border-radius: 8px;">
        <p class="text-muted" style="margin-bottom:0.5rem;">No experience records added.</p>
        <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('btn-add-experience').click();">
          + Add Work Experience
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = '';
  appState.experience.forEach((exp, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-item-card';
    const isFirst = index === 0;
    const isLast = index === appState.experience.length - 1;

    card.innerHTML = `
      <div class="card-top-bar">
        <span class="card-title-preview">#${index + 1} — ${escapeHtml(exp.title || 'Job Title')} at ${escapeHtml(exp.company || 'Company')}</span>
        <div class="card-actions-group">
          <button type="button" class="icon-btn" title="Move Up" ${isFirst ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''} onclick="moveArrayItem('experience', ${index}, -1)">${ICONS.chevronUp}</button>
          <button type="button" class="icon-btn" title="Move Down" ${isLast ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''} onclick="moveArrayItem('experience', ${index}, 1)">${ICONS.chevronDown}</button>
          <button type="button" class="icon-btn danger" title="Remove" onclick="removeArrayItem('experience', ${index})">${ICONS.trash}</button>
        </div>
      </div>
      <div class="card-body">
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Job Title <span class="required-star">*</span></label>
            <input type="text" class="form-input" value="${escapeHtml(exp.title || '')}" placeholder="e.g. Software Engineer" oninput="updateExpProp('${exp.id}', 'title', this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">Company Name <span class="required-star">*</span></label>
            <input type="text" class="form-input" value="${escapeHtml(exp.company || '')}" placeholder="e.g. Brain Station 23 Ltd." oninput="updateExpProp('${exp.id}', 'company', this.value)">
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Employment Type</label>
            <select class="form-select" onchange="updateExpProp('${exp.id}', 'employmentType', this.value)">
              <option value="Full-time" ${exp.employmentType === 'Full-time' ? 'selected' : ''}>Full-time</option>
              <option value="Part-time" ${exp.employmentType === 'Part-time' ? 'selected' : ''}>Part-time</option>
              <option value="Internship" ${exp.employmentType === 'Internship' ? 'selected' : ''}>Internship</option>
              <option value="Contract" ${exp.employmentType === 'Contract' ? 'selected' : ''}>Contract</option>
              <option value="Freelance" ${exp.employmentType === 'Freelance' ? 'selected' : ''}>Freelance</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Location</label>
            <input type="text" class="form-input" value="${escapeHtml(exp.location || '')}" placeholder="e.g. Dhaka, Bangladesh (or Remote)" oninput="updateExpProp('${exp.id}', 'location', this.value)">
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Start Date</label>
            <input type="text" class="form-input" value="${escapeHtml(exp.startDate || '')}" placeholder="e.g. Jan 2023" oninput="updateExpProp('${exp.id}', 'startDate', this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">End Date</label>
            <input type="text" class="form-input" id="exp_end_${exp.id}" ${exp.isCurrent ? 'disabled' : ''} value="${escapeHtml(exp.endDate || '')}" placeholder="e.g. Present (or Dec 2023)" oninput="updateExpProp('${exp.id}', 'endDate', this.value)">
            <label class="checkbox-label">
              <input type="checkbox" ${exp.isCurrent ? 'checked' : ''} onchange="handleCurrentJobToggle('${exp.id}', this.checked)">
              <span>Currently working here</span>
            </label>
          </div>
        </div>
        <div class="form-group">
          <div class="label-with-hint">
            <label class="form-label">Responsibilities &amp; Achievements</label>
            <span class="field-hint">Press Enter for bullet points</span>
          </div>
          <textarea class="form-textarea" rows="4" placeholder="• Architected responsive frontend components with modern JavaScript...&#10;• Improved page performance by 35% through bundle optimization..." oninput="updateExpProp('${exp.id}', 'responsibilities', this.value)">${escapeHtml(exp.responsibilities || '')}</textarea>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

window.handleCurrentJobToggle = function(expId, isCurrent) {
  const exp = appState.experience.find(e => e.id === expId);
  if (!exp) return;
  exp.isCurrent = isCurrent;
  if (isCurrent) exp.endDate = '';
  const input = document.getElementById(`exp_end_${expId}`);
  if (input) {
    input.disabled = isCurrent;
    if (isCurrent) input.value = '';
  }
  saveStateToStorage();
  updateLivePreview();
};

window.updateExpProp = function(expId, prop, val) {
  const exp = appState.experience.find(e => e.id === expId);
  if (!exp) return;
  exp[prop] = val;
  saveStateToStorage();
  updateLivePreview();
};

function renderProjectCards() {
  const container = document.getElementById('project-items-list');
  if (!container) return;

  if (appState.projects.length === 0) {
    container.innerHTML = `
      <div class="empty-state-card" style="text-align:center; padding: 1.25rem; background: var(--slate-100); border-radius: 8px;">
        <p class="text-muted" style="margin-bottom:0.5rem;">No projects added yet.</p>
        <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('btn-add-project').click();">
          + Add Project
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = '';
  appState.projects.forEach((proj, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-item-card';
    const isFirst = index === 0;
    const isLast = index === appState.projects.length - 1;

    card.innerHTML = `
      <div class="card-top-bar">
        <span class="card-title-preview">#${index + 1} — ${escapeHtml(proj.name || 'Project Name')}</span>
        <div class="card-actions-group">
          <button type="button" class="icon-btn" title="Move Up" ${isFirst ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''} onclick="moveArrayItem('projects', ${index}, -1)">${ICONS.chevronUp}</button>
          <button type="button" class="icon-btn" title="Move Down" ${isLast ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''} onclick="moveArrayItem('projects', ${index}, 1)">${ICONS.chevronDown}</button>
          <button type="button" class="icon-btn danger" title="Remove" onclick="removeArrayItem('projects', ${index})">${ICONS.trash}</button>
        </div>
      </div>
      <div class="card-body">
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Project Name <span class="required-star">*</span></label>
            <input type="text" class="form-input" value="${escapeHtml(proj.name || '')}" placeholder="e.g. BanglaPay — FinTech Payment Gateway" oninput="updateProjProp('${proj.id}', 'name', this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">Technologies Used</label>
            <input type="text" class="form-input" value="${escapeHtml(proj.technologies || '')}" placeholder="e.g. JavaScript, React, Node.js, Tailwind" oninput="updateProjProp('${proj.id}', 'technologies', this.value)">
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Project / GitHub URL</label>
            <input type="url" class="form-input" value="${escapeHtml(proj.url || '')}" placeholder="e.g. https://github.com/tanvir-swe/project" oninput="updateProjProp('${proj.id}', 'url', this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">Duration / Year</label>
            <input type="text" class="form-input" value="${escapeHtml(proj.duration || '')}" placeholder="e.g. 2023" oninput="updateProjProp('${proj.id}', 'duration', this.value)">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Project Highlights / Description</label>
          <textarea class="form-textarea" rows="2" placeholder="Describe key features, engineering challenges, and achievements..." oninput="updateProjProp('${proj.id}', 'description', this.value)">${escapeHtml(proj.description || '')}</textarea>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

window.updateProjProp = function(projId, prop, val) {
  const p = appState.projects.find(item => item.id === projId);
  if (!p) return;
  p[prop] = val;
  saveStateToStorage();
  updateLivePreview();
};

function renderSkillTags() {
  const container = document.getElementById('skill-tags-list');
  if (!container) return;

  if (appState.skills.length === 0) {
    container.innerHTML = `<span class="text-muted" style="font-size:0.8125rem;">No skills added yet. Type a skill above and click Add.</span>`;
    return;
  }

  container.innerHTML = '';
  appState.skills.forEach((skill, index) => {
    const pill = document.createElement('span');
    pill.className = 'skill-tag-pill';
    pill.innerHTML = `
      <span>${escapeHtml(skill)}</span>
      <button type="button" class="skill-tag-remove" title="Remove ${escapeHtml(skill)}" onclick="removeSkill(${index})">&times;</button>
    `;
    container.appendChild(pill);
  });
}

window.removeSkill = function(index) {
  appState.skills.splice(index, 1);
  saveStateToStorage();
  renderSkillTags();
  updateLivePreview();
};

function renderInterestTags() {
  const container = document.getElementById('interest-tags-list');
  if (!container) return;

  if (appState.interests.length === 0) {
    container.innerHTML = `<span class="text-muted" style="font-size:0.8125rem;">No interests added yet.</span>`;
    return;
  }

  container.innerHTML = '';
  appState.interests.forEach((item, index) => {
    const pill = document.createElement('span');
    pill.className = 'skill-tag-pill';
    pill.innerHTML = `
      <span>${escapeHtml(item)}</span>
      <button type="button" class="skill-tag-remove" title="Remove" onclick="removeInterest(${index})">&times;</button>
    `;
    container.appendChild(pill);
  });
}

window.removeInterest = function(index) {
  appState.interests.splice(index, 1);
  saveStateToStorage();
  renderInterestTags();
  updateLivePreview();
};

function renderLanguageCards() {
  const container = document.getElementById('language-items-list');
  if (!container) return;

  container.innerHTML = '';
  appState.languages.forEach((lang, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-item-card';
    card.innerHTML = `
      <div class="card-top-bar" style="margin-bottom:0.5rem; padding-bottom:0.35rem;">
        <span class="card-title-preview">${escapeHtml(lang.name || 'Language')}</span>
        <button type="button" class="icon-btn danger" onclick="removeArrayItem('languages', ${index})">${ICONS.trash}</button>
      </div>
      <div class="form-grid-2">
        <div class="form-group" style="margin-bottom:0;">
          <input type="text" class="form-input" value="${escapeHtml(lang.name || '')}" placeholder="Language (e.g. Bengali, English)" oninput="updateLangProp('${lang.id}', 'name', this.value)">
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <select class="form-select" onchange="updateLangProp('${lang.id}', 'proficiency', this.value)">
            <option value="Native / Bilingual" ${lang.proficiency === 'Native / Bilingual' ? 'selected' : ''}>Native / Bilingual</option>
            <option value="Fluent" ${lang.proficiency === 'Fluent' ? 'selected' : ''}>Fluent</option>
            <option value="Professional Working" ${lang.proficiency === 'Professional Working' ? 'selected' : ''}>Professional Working</option>
            <option value="Intermediate" ${lang.proficiency === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
            <option value="Elementary" ${lang.proficiency === 'Elementary' ? 'selected' : ''}>Elementary</option>
          </select>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

window.updateLangProp = function(langId, prop, val) {
  const l = appState.languages.find(item => item.id === langId);
  if (!l) return;
  l[prop] = val;
  saveStateToStorage();
  updateLivePreview();
};

function renderAwardCards() {
  const container = document.getElementById('award-items-list');
  if (!container) return;

  container.innerHTML = '';
  appState.awards.forEach((award, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-item-card';
    card.innerHTML = `
      <div class="card-top-bar" style="margin-bottom:0.5rem; padding-bottom:0.35rem;">
        <span class="card-title-preview">${escapeHtml(award.name || 'Award Title')}</span>
        <button type="button" class="icon-btn danger" onclick="removeArrayItem('awards', ${index})">${ICONS.trash}</button>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Award Name</label>
          <input type="text" class="form-input" value="${escapeHtml(award.name || '')}" placeholder="e.g. Champion — National Hackathon" oninput="updateAwardProp('${award.id}', 'name', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Issuing Organization / Event</label>
          <input type="text" class="form-input" value="${escapeHtml(award.issuer || '')}" placeholder="e.g. ICT Division, Bangladesh" oninput="updateAwardProp('${award.id}', 'issuer', this.value)">
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Year</label>
          <input type="text" class="form-input" value="${escapeHtml(award.year || '')}" placeholder="e.g. 2023" oninput="updateAwardProp('${award.id}', 'year', this.value)">
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Brief Description</label>
          <input type="text" class="form-input" value="${escapeHtml(award.description || '')}" placeholder="e.g. 1st place among 120+ teams nationwide" oninput="updateAwardProp('${award.id}', 'description', this.value)">
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

window.updateAwardProp = function(id, prop, val) {
  const item = appState.awards.find(a => a.id === id);
  if (!item) return;
  item[prop] = val;
  saveStateToStorage();
  updateLivePreview();
};

function renderCertCards() {
  const container = document.getElementById('cert-items-list');
  if (!container) return;

  container.innerHTML = '';
  appState.certifications.forEach((cert, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-item-card';
    card.innerHTML = `
      <div class="card-top-bar" style="margin-bottom:0.5rem; padding-bottom:0.35rem;">
        <span class="card-title-preview">${escapeHtml(cert.name || 'Certification Name')}</span>
        <button type="button" class="icon-btn danger" onclick="removeArrayItem('certifications', ${index})">${ICONS.trash}</button>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Certification Title</label>
          <input type="text" class="form-input" value="${escapeHtml(cert.name || '')}" placeholder="e.g. AWS Certified Solutions Architect" oninput="updateCertProp('${cert.id}', 'name', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Issuing Body</label>
          <input type="text" class="form-input" value="${escapeHtml(cert.issuer || '')}" placeholder="e.g. Amazon Web Services" oninput="updateCertProp('${cert.id}', 'issuer', this.value)">
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Year / Issue Date</label>
          <input type="text" class="form-input" value="${escapeHtml(cert.year || '')}" placeholder="e.g. 2023" oninput="updateCertProp('${cert.id}', 'year', this.value)">
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Credential URL / Verification</label>
          <input type="url" class="form-input" value="${escapeHtml(cert.url || '')}" placeholder="e.g. https://aws.amazon.com/verify" oninput="updateCertProp('${cert.id}', 'url', this.value)">
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

window.updateCertProp = function(id, prop, val) {
  const item = appState.certifications.find(c => c.id === id);
  if (!item) return;
  item[prop] = val;
  saveStateToStorage();
  updateLivePreview();
};

function renderActivityCards() {
  const container = document.getElementById('activity-items-list');
  if (!container) return;

  container.innerHTML = '';
  appState.activities.forEach((act, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-item-card';
    card.innerHTML = `
      <div class="card-top-bar" style="margin-bottom:0.5rem; padding-bottom:0.35rem;">
        <span class="card-title-preview">${escapeHtml(act.role || 'Role')} at ${escapeHtml(act.organization || 'Club')}</span>
        <button type="button" class="icon-btn danger" onclick="removeArrayItem('activities', ${index})">${ICONS.trash}</button>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Role / Title</label>
          <input type="text" class="form-input" value="${escapeHtml(act.role || '')}" placeholder="e.g. Vice President / Volunteer" oninput="updateActProp('${act.id}', 'role', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Organization / Club</label>
          <input type="text" class="form-input" value="${escapeHtml(act.organization || '')}" placeholder="e.g. DIU Computer Programming Club" oninput="updateActProp('${act.id}', 'organization', this.value)">
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Duration</label>
          <input type="text" class="form-input" value="${escapeHtml(act.duration || '')}" placeholder="e.g. 2021 – 2022" oninput="updateActProp('${act.id}', 'duration', this.value)">
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Contributions / Details</label>
          <input type="text" class="form-input" value="${escapeHtml(act.description || '')}" placeholder="e.g. Organized national programming contest" oninput="updateActProp('${act.id}', 'description', this.value)">
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

window.updateActProp = function(id, prop, val) {
  const item = appState.activities.find(a => a.id === id);
  if (!item) return;
  item[prop] = val;
  saveStateToStorage();
  updateLivePreview();
};

// =============================================================================
// 8. REFERENCES SECTION
// =============================================================================

function renderReferenceCards() {
  const container = document.getElementById('reference-items-list');
  if (!container) return;
  if (!appState.references) appState.references = [];

  if (appState.references.length === 0) {
    container.innerHTML = `
      <div class="empty-state-card" style="text-align:center; padding:1.25rem; background:var(--slate-100); border-radius:8px;">
        <p class="text-muted" style="margin-bottom:0.5rem;">No references added yet.</p>
        <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('btn-add-reference').click();">
          + Add Reference
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = '';
  appState.references.forEach((ref, index) => {
    const card = document.createElement('div');
    card.className = 'dynamic-item-card';
    card.innerHTML = `
      <div class="card-top-bar" style="margin-bottom:0.5rem; padding-bottom:0.35rem;">
        <span class="card-title-preview">${escapeHtml(ref.name || 'Reference')}</span>
        <button type="button" class="icon-btn danger" onclick="removeArrayItem('references', ${index})">${ICONS.trash}</button>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input type="text" class="form-input" value="${escapeHtml(ref.name || '')}" placeholder="e.g. Dr. Mohammad Anwar Hossain" oninput="updateRefProp('${ref.id}', 'name', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Title / Position</label>
          <input type="text" class="form-input" value="${escapeHtml(ref.title || '')}" placeholder="e.g. Professor & Head of Department" oninput="updateRefProp('${ref.id}', 'title', this.value)">
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Organization / University</label>
          <input type="text" class="form-input" value="${escapeHtml(ref.company || '')}" placeholder="e.g. Daffodil International University" oninput="updateRefProp('${ref.id}', 'company', this.value)">
        </div>
        <div class="form-group">
          <label class="form-label">Relationship</label>
          <input type="text" class="form-input" value="${escapeHtml(ref.relationship || '')}" placeholder="e.g. Academic Supervisor / Former Manager" oninput="updateRefProp('${ref.id}', 'relationship', this.value)">
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Email</label>
          <input type="email" class="form-input" value="${escapeHtml(ref.email || '')}" placeholder="email@example.com" oninput="updateRefProp('${ref.id}', 'email', this.value)">
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Phone</label>
          <input type="tel" class="form-input" value="${escapeHtml(ref.phone || '')}" placeholder="+880 1xxx xxxxxx" oninput="updateRefProp('${ref.id}', 'phone', this.value)">
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

window.updateRefProp = function(id, prop, val) {
  const item = (appState.references || []).find(r => r.id === id);
  if (!item) return;
  item[prop] = val;
  saveStateToStorage();
  updateLivePreview();
};

// Generic Array Utilities
window.moveArrayItem = function(key, index, delta) {
  const arr = appState[key];
  if (!arr) return;
  const targetIndex = index + delta;
  if (targetIndex < 0 || targetIndex >= arr.length) return;

  const temp = arr[index];
  arr[index] = arr[targetIndex];
  arr[targetIndex] = temp;

  saveStateToStorage();
  refreshSectionView(key);
  updateLivePreview();
};

window.removeArrayItem = function(key, index) {
  const arr = appState[key];
  if (!arr) return;
  arr.splice(index, 1);
  saveStateToStorage();
  refreshSectionView(key);
  updateLivePreview();
  showToast('Entry removed.', 'info');
};

function refreshSectionView(key) {
  if (key === 'education') renderEducationCards();
  else if (key === 'experience') renderExperienceCards();
  else if (key === 'projects') renderProjectCards();
  else if (key === 'languages') renderLanguageCards();
  else if (key === 'awards') renderAwardCards();
  else if (key === 'certifications') renderCertCards();
  else if (key === 'activities') renderActivityCards();
  else if (key === 'references') renderReferenceCards();
}

// =============================================================================
// 9. TEMPLATE SWITCHER (5 TEMPLATES)
// =============================================================================

function bindTemplateSwitchers() {
  const pills = document.querySelectorAll('.template-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      const targetTemplate = pill.getAttribute('data-template');
      pills.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-checked', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-checked', 'true');

      appState.template = targetTemplate;
      setTemplateClass(targetTemplate);
      saveStateToStorage();
      updateLivePreview();
      showToast(`Switched to ${pill.textContent.trim()} template.`, 'info');
    });
  });
}

function setTemplateClass(templateName) {
  const preview = document.getElementById('resume-preview');
  if (!preview) return;

  preview.classList.remove(
    'template-classic-teal',
    'template-modern-pro',
    'template-simple-ats',
    'template-minimalist',
    'template-creative'
  );
  preview.classList.add(templateName || 'template-classic-teal');

  const pills = document.querySelectorAll('.template-pill');
  pills.forEach(pill => {
    if (pill.getAttribute('data-template') === templateName) {
      pill.classList.add('active');
      pill.setAttribute('aria-checked', 'true');
    } else {
      pill.classList.remove('active');
      pill.setAttribute('aria-checked', 'false');
    }
  });
}

// =============================================================================
// 10. MULTIPLE CV PROFILES MANAGER
// =============================================================================

function bindProfileManager() {
  const profileSelect = document.getElementById('profile-select');
  const btnSave = document.getElementById('btn-save-profile');
  const btnDelete = document.getElementById('btn-delete-profile');

  loadProfileList();

  if (profileSelect) {
    profileSelect.addEventListener('change', () => {
      const name = profileSelect.value;
      if (name === 'default') {
        loadSavedState();
      } else {
        loadProfile(name);
      }
      renderAllSections();
      updateLivePreview();
    });
  }

  if (btnSave) {
    btnSave.addEventListener('click', () => {
      const name = prompt('Enter a name for this profile (e.g. "Software Engineer", "Academic CV", "Company A")');
      if (!name || !name.trim()) return;
      saveProfile(name.trim());
      showToast(`Profile "${name.trim()}" saved!`, 'success');
    });
  }

  if (btnDelete) {
    btnDelete.addEventListener('click', () => {
      const name = profileSelect?.value;
      if (!name || name === 'default') return;
      if (!confirm(`Are you sure you want to delete profile "${name}"?`)) return;
      deleteProfile(name);
      showToast(`Profile "${name}" deleted.`, 'info');
    });
  }
}

function getProfiles() {
  try {
    return JSON.parse(localStorage.getItem(PROFILES_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveProfile(name) {
  const profiles = getProfiles();
  profiles[name] = JSON.parse(JSON.stringify(appState));
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  loadProfileList();
  const sel = document.getElementById('profile-select');
  if (sel) sel.value = name;
}

function loadProfile(name) {
  const profiles = getProfiles();
  if (profiles[name]) {
    appState = Object.assign({}, defaultState, JSON.parse(JSON.stringify(profiles[name])));
    populatePersonalFormFields();
    populateCoverLetterFields();
    saveStateToStorage();
  }
}

function deleteProfile(name) {
  const profiles = getProfiles();
  delete profiles[name];
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  loadProfileList();
  const sel = document.getElementById('profile-select');
  if (sel) sel.value = 'default';
  loadSavedState();
}

function loadProfileList() {
  const sel = document.getElementById('profile-select');
  const btnDel = document.getElementById('btn-delete-profile');
  if (!sel) return;

  const profiles = getProfiles();
  const names = Object.keys(profiles);

  sel.innerHTML = '<option value="default">Default Profile</option>';
  names.forEach(n => {
    const opt = document.createElement('option');
    opt.value = n;
    opt.textContent = n;
    sel.appendChild(opt);
  });

  if (btnDel) btnDel.style.display = names.length > 0 ? 'inline-flex' : 'none';
}

// =============================================================================
// 11. ATS KEYWORD COMPATIBILITY CHECKER
// =============================================================================

function bindAtsChecker() {
  const btnOpen = document.getElementById('btn-open-ats');
  const modal = document.getElementById('ats-modal');
  const btnClose = document.getElementById('btn-close-ats');
  const btnCloseFooter = document.getElementById('btn-close-ats-footer');
  const btnRun = document.getElementById('ats-run-btn');

  const closeModal = () => { if (modal) modal.style.display = 'none'; };

  if (btnOpen) btnOpen.addEventListener('click', () => { if (modal) modal.style.display = 'flex'; });
  if (btnClose) btnClose.addEventListener('click', closeModal);
  if (btnCloseFooter) btnCloseFooter.addEventListener('click', closeModal);

  if (btnRun) {
    btnRun.addEventListener('click', () => {
      const jobDesc = document.getElementById('ats-job-desc')?.value || '';
      if (!jobDesc.trim()) {
        showToast('Please paste a job description first.', 'info');
        return;
      }
      runAtsAnalysis(jobDesc);
    });
  }
}

function runAtsAnalysis(jobDescription) {
  const resultsDiv = document.getElementById('ats-results');
  if (!resultsDiv) return;

  const p = appState.personal;
  const cvParts = [
    p.fullName, p.professionalTitle, p.objective,
    ...appState.skills,
    ...(appState.experience || []).map(e => [e.title, e.company, e.responsibilities].join(' ')),
    ...(appState.education || []).map(e => [e.degreeName, e.customDegree, e.details, e.technology].join(' ')),
    ...(appState.projects || []).map(pr => [pr.name, pr.technologies, pr.description].join(' ')),
    ...(appState.certifications || []).map(c => c.name),
    ...(appState.interests || [])
  ];
  const cvText = cvParts.join(' ').toLowerCase();

  const stopWords = new Set([
    'the','and','for','are','but','not','you','all','can','had','her','was','one','our',
    'out','has','have','been','will','with','this','that','from','they','each','which',
    'their','what','about','would','make','like','just','over','such','take','than',
    'them','very','some','could','into','other','then','now','look','only','come','its',
    'also','back','after','use','two','how','get','want','she','him','his','call','who',
    'said','does','let','able','more','need','must','shall','may','using','these',
    'should','work','working','role','position','team','within','well','ensure','across',
    'help','provide','manage','strong','good','lead','include','develop','create','build',
    'experience','years','year','required','preferred','skills','knowledge','ability',
    'understanding','responsible'
  ]);

  const rawWords = jobDescription
    .toLowerCase()
    .replace(/[^a-z0-9+#.\-\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 3 && !stopWords.has(w));

  const keywordFreq = {};
  rawWords.forEach(w => { keywordFreq[w] = (keywordFreq[w] || 0) + 1; });

  const keywords = Object.entries(keywordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 25)
    .map(([word]) => word);

  let found = 0;
  const results = keywords.map(kw => {
    const isFound = cvText.includes(kw);
    if (isFound) found++;
    return { keyword: kw, found: isFound };
  });

  const score = keywords.length > 0 ? Math.round((found / keywords.length) * 100) : 0;
  const scoreClass = score >= 70 ? 'ats-score-high' : score >= 40 ? 'ats-score-medium' : 'ats-score-low';
  const missingKeywords = results.filter(r => !r.found);

  resultsDiv.innerHTML = `
    <div class="ats-score-circle ${scoreClass}">${score}%</div>
    <p style="text-align:center; font-weight:700; margin-bottom:0.75rem; font-size:1rem;">
      ATS Match Score: ${found} of ${keywords.length} keywords found
    </p>
    <ul class="ats-keyword-list">
      ${results.map(r => `
        <li class="ats-keyword-item ${r.found ? 'ats-keyword-found' : 'ats-keyword-missing'}">
          <span>${r.found ? '✅' : '❌'}</span>
          <strong>${escapeHtml(r.keyword)}</strong>
        </li>
      `).join('')}
    </ul>
    ${missingKeywords.length > 0 ? `
      <div class="ats-suggestions">
        <strong>💡 Optimization Suggestions:</strong>
        <p style="margin-top:4px;">Consider adding these missing keywords to your skills, experience bullets, or summary: <strong>${missingKeywords.map(m => escapeHtml(m.keyword)).join(', ')}</strong></p>
      </div>
    ` : '<div class="ats-suggestions"><strong>🎉 Excellent!</strong> Your CV matches all detected key requirements from this job description.</div>'}
  `;
}

// =============================================================================
// 12. COVER LETTER BUILDER
// =============================================================================

function bindCoverLetter() {
  const btnPreview = document.getElementById('btn-preview-cover-letter');
  const btnDownload = document.getElementById('btn-download-cover-letter');
  const modal = document.getElementById('cover-letter-modal');
  const btnCloseModal = document.getElementById('btn-close-cl-modal');
  const btnCloseFooter = document.getElementById('btn-close-cl-footer');
  const btnDownloadFromModal = document.getElementById('btn-download-cl-from-modal');

  const fields = ['cl-recipient', 'cl-company', 'cl-position', 'cl-date', 'cl-opening', 'cl-body', 'cl-closing'];
  fields.forEach(fId => {
    const el = document.getElementById(fId);
    if (el) {
      el.addEventListener('input', () => {
        const prop = fId.replace('cl-', '');
        const propMap = {
          recipient: 'recipientName',
          company: 'companyName',
          position: 'position',
          date: 'date',
          opening: 'opening',
          body: 'body',
          closing: 'closing'
        };
        if (!appState.coverLetter) appState.coverLetter = {};
        appState.coverLetter[propMap[prop] || prop] = el.value;
        saveStateToStorage();
      });
    }
  });

  if (btnPreview) btnPreview.addEventListener('click', previewCoverLetter);
  if (btnDownload) btnDownload.addEventListener('click', downloadCoverLetterPdf);
  if (btnDownloadFromModal) btnDownloadFromModal.addEventListener('click', downloadCoverLetterPdf);

  const closeModal = () => { if (modal) modal.style.display = 'none'; };
  if (btnCloseModal) btnCloseModal.addEventListener('click', closeModal);
  if (btnCloseFooter) btnCloseFooter.addEventListener('click', closeModal);
}

function populateCoverLetterFields() {
  if (!appState.coverLetter) return;
  const cl = appState.coverLetter;
  setVal('cl-recipient', cl.recipientName);
  setVal('cl-company', cl.companyName);
  setVal('cl-position', cl.position);
  setVal('cl-date', cl.date);
  setVal('cl-opening', cl.opening);
  setVal('cl-body', cl.body);
  setVal('cl-closing', cl.closing);
}

function previewCoverLetter() {
  const modal = document.getElementById('cover-letter-modal');
  const content = document.getElementById('cover-letter-preview-content');
  if (!modal || !content) return;

  const cl = appState.coverLetter || {};
  const p = appState.personal || {};

  content.innerHTML = `
    <div style="text-align:right; margin-bottom:2rem; font-size:10pt;">
      <strong style="font-size:14pt; color:#0f172a;">${escapeHtml(p.fullName || 'Your Name')}</strong><br>
      ${p.professionalTitle ? '<span style="color:#0d9488; font-weight:600;">' + escapeHtml(p.professionalTitle) + '</span><br>' : ''}
      ${p.address ? escapeHtml(p.address) + '<br>' : ''}
      ${p.cityCountry ? escapeHtml(p.cityCountry) + '<br>' : ''}
      ${p.email ? escapeHtml(p.email) + '<br>' : ''}
      ${p.phone ? escapeHtml(p.phone) + '<br>' : ''}
      ${cl.date ? '<br><span style="color:#64748b;">' + escapeHtml(cl.date) + '</span>' : ''}
    </div>

    <div style="margin-bottom:1.5rem;">
      ${cl.recipientName ? '<strong>' + escapeHtml(cl.recipientName) + '</strong><br>' : ''}
      ${cl.companyName ? escapeHtml(cl.companyName) + '<br>' : ''}
      ${cl.position ? '<span style="color:#475569;">Application for: ' + escapeHtml(cl.position) + '</span>' : ''}
    </div>

    <div style="margin-bottom:1.25rem;">
      ${cl.recipientName ? 'Dear ' + escapeHtml(cl.recipientName) + ',' : 'Dear Hiring Team,'}
    </div>

    ${cl.opening ? '<p style="margin-bottom:1rem; text-align:justify;">' + escapeHtml(cl.opening) + '</p>' : ''}
    ${cl.body ? cl.body.split('\n').filter(Boolean).map(para => '<p style="margin-bottom:1rem; text-align:justify;">' + escapeHtml(para) + '</p>').join('') : ''}
    ${cl.closing ? '<p style="margin-bottom:1.5rem; text-align:justify;">' + escapeHtml(cl.closing) + '</p>' : ''}

    <div style="margin-top:2rem;">
      Sincerely,<br><br>
      <strong style="font-size:12pt; color:#0f172a;">${escapeHtml(p.fullName || 'Your Name')}</strong>
    </div>
  `;

  modal.style.display = 'flex';
}

function downloadCoverLetterPdf() {
  previewCoverLetter();
  const content = document.getElementById('cover-letter-preview-content');
  if (!content || typeof window.html2pdf !== 'function') {
    showToast('Opening system print dialog...', 'info');
    window.print();
    return;
  }

  const name = sanitizeFilename(appState.personal.fullName || 'Cover_Letter');
  const opt = {
    margin: [15, 15, 15, 15],
    filename: name + '_Cover_Letter.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  window.html2pdf().set(opt).from(content).save().then(() => {
    showToast('Cover letter PDF downloaded!', 'success');
  }).catch(() => {
    showToast('PDF generation failed.', 'danger');
  });
}

// =============================================================================
// 13. QR CODE & DARK MODE
// =============================================================================

function bindQrCodeToggle() {
  const toggle = document.getElementById('qr-code-toggle');
  if (toggle) {
    if (appState.settings?.showQrCode) toggle.checked = true;

    toggle.addEventListener('change', () => {
      if (!appState.settings) appState.settings = {};
      appState.settings.showQrCode = toggle.checked;
      saveStateToStorage();
      updateLivePreview();
    });
  }
}

function buildQrCodeHtml() {
  if (!appState.settings?.showQrCode) return '';
  const url = appState.personal.website || appState.personal.linkedin || appState.personal.github || '';
  if (!url) return '';

  const fullUrl = url.startsWith('http') ? url : 'https://' + url;
  return `
    <section class="cv-section cv-qr-section">
      <div class="cv-qr-code" id="cv-qr-code" data-url="${escapeHtml(fullUrl)}"></div>
      <div class="cv-qr-label">Scan to connect</div>
    </section>
  `;
}

function bindDarkMode() {
  const toggleBtn = document.getElementById('dark-mode-toggle');
  const sunIcon = toggleBtn?.querySelector('.icon-sun');
  const moonIcon = toggleBtn?.querySelector('.icon-moon');

  const savedDark = localStorage.getItem('cv_maker_dark_mode');
  if (savedDark === 'true') {
    document.body.classList.add('dark-mode');
    if (sunIcon) sunIcon.style.display = 'none';
    if (moonIcon) moonIcon.style.display = 'inline';
    appState.settings = appState.settings || {};
    appState.settings.darkMode = true;
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark-mode');
      localStorage.setItem('cv_maker_dark_mode', isDark);
      if (sunIcon) sunIcon.style.display = isDark ? 'none' : 'inline';
      if (moonIcon) moonIcon.style.display = isDark ? 'inline' : 'none';
      showToast(isDark ? 'Dark mode enabled' : 'Light mode enabled', 'info');
    });
  }
}

// =============================================================================
// 14. ACCORDION SECTION COLLAPSE/EXPAND
// =============================================================================

function bindSectionCollapse() {
  const headers = document.querySelectorAll('.form-section-header');
  headers.forEach(header => {
    if (header.querySelector('.section-collapse-btn')) return;

    const collapseBtn = document.createElement('button');
    collapseBtn.type = 'button';
    collapseBtn.className = 'icon-btn section-collapse-btn';
    collapseBtn.title = 'Collapse/Expand Section';
    collapseBtn.innerHTML = ICONS.chevronDown;
    collapseBtn.setAttribute('aria-label', 'Toggle section');
    header.appendChild(collapseBtn);

    collapseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = header.closest('.form-section-card');
      if (card) card.classList.toggle('collapsed');
    });

    header.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('a') || e.target.closest('input') || e.target.closest('select')) return;
      const card = header.closest('.form-section-card');
      if (card) card.classList.toggle('collapsed');
    });
  });
}

// =============================================================================
// 15. DRAG & DROP REORDERING
// =============================================================================

function initDragAndDrop() {
  const lists = [
    { id: 'education-items-list', key: 'education' },
    { id: 'experience-items-list', key: 'experience' },
    { id: 'project-items-list', key: 'projects' },
    { id: 'award-items-list', key: 'awards' },
    { id: 'cert-items-list', key: 'certifications' },
    { id: 'activity-items-list', key: 'activities' },
    { id: 'reference-items-list', key: 'references' }
  ];

  lists.forEach(item => {
    setupDragDrop(item.id, item.key);
  });
}

let dragSrcIndex = null;
let dragSrcKey = null;

function setupDragDrop(containerId, stateKey) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const applyDraggable = () => {
    const cards = container.querySelectorAll('.dynamic-item-card');
    cards.forEach((card, index) => {
      card.setAttribute('draggable', 'true');
      card.dataset.index = index;
      card.dataset.stateKey = stateKey;

      card.ondragstart = function(e) {
        dragSrcIndex = parseInt(this.dataset.index);
        dragSrcKey = this.dataset.stateKey;
        this.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', dragSrcIndex);
      };

      card.ondragend = function() {
        this.classList.remove('dragging');
        container.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
      };

      card.ondragover = function(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        if (this.dataset.stateKey === dragSrcKey) {
          this.classList.add('drag-over');
        }
      };

      card.ondragleave = function() {
        this.classList.remove('drag-over');
      };

      card.ondrop = function(e) {
        e.preventDefault();
        this.classList.remove('drag-over');

        const targetIndex = parseInt(this.dataset.index);
        const targetKey = this.dataset.stateKey;

        if (targetKey !== dragSrcKey || targetIndex === dragSrcIndex) return;

        const arr = appState[dragSrcKey];
        if (!arr) return;

        const [movedItem] = arr.splice(dragSrcIndex, 1);
        arr.splice(targetIndex, 0, movedItem);

        saveStateToStorage();
        refreshSectionView(dragSrcKey);
        updateLivePreview();
        showToast('Item reordered.', 'info');
      };
    });
  };

  const observer = new MutationObserver(() => applyDraggable());
  observer.observe(container, { childList: true });
  applyDraggable();
}

// =============================================================================
// 16. REAL-TIME FORM VALIDATION
// =============================================================================

function setupFieldValidation() {
  const validateEmail = (email) => !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone) => !phone || /^[+]?[\d\s\-().]{7,20}$/.test(phone);
  const validateUrl = (url) => {
    if (!url) return true;
    try {
      new URL(url.startsWith('http') ? url : 'https://' + url);
      return true;
    } catch {
      return false;
    }
  };

  const fields = [
    { id: 'email', validator: validateEmail, msg: 'Please enter a valid email address.' },
    { id: 'phone', validator: validatePhone, msg: 'Please enter a valid phone number.' },
    { id: 'website', validator: validateUrl, msg: 'Please enter a valid website URL.' },
    { id: 'linkedin', validator: validateUrl, msg: 'Please enter a valid LinkedIn URL.' },
    { id: 'github', validator: validateUrl, msg: 'Please enter a valid GitHub URL.' }
  ];

  fields.forEach(f => {
    const field = document.getElementById(f.id);
    if (!field) return;

    let errorEl = field.parentElement.querySelector('.validation-msg');
    if (!errorEl) {
      errorEl = document.createElement('div');
      errorEl.className = 'validation-msg';
      errorEl.textContent = f.msg;
      field.parentElement.appendChild(errorEl);
    }

    field.addEventListener('blur', () => {
      const isValid = f.validator(field.value.trim());
      field.classList.toggle('input-error', !isValid);
      errorEl.classList.toggle('visible', !isValid);
    });

    field.addEventListener('input', () => {
      field.classList.remove('input-error');
      errorEl.classList.remove('visible');
    });
  });
}

// =============================================================================
// 17. LIVE CV PREVIEW GENERATOR
// =============================================================================

function updateLivePreview() {
  const preview = document.getElementById('resume-preview');
  if (!preview) return;

  const p = appState.personal;
  const template = appState.template || 'template-classic-teal';

  const contactItems = [];
  if (p.email) contactItems.push(`<span class="cv-contact-item">${ICONS.email}<span>${escapeHtml(p.email)}</span></span>`);
  if (p.phone) contactItems.push(`<span class="cv-contact-item">${ICONS.phone}<span>${escapeHtml(p.phone)}</span></span>`);
  if (p.cityCountry || p.address) {
    const loc = [p.address, p.cityCountry].filter(Boolean).join(', ');
    contactItems.push(`<span class="cv-contact-item">${ICONS.location}<span>${escapeHtml(loc)}</span></span>`);
  }
  if (p.website) contactItems.push(`<span class="cv-contact-item">${ICONS.website}<span>${cleanUrl(p.website)}</span></span>`);
  if (p.linkedin) contactItems.push(`<span class="cv-contact-item">${ICONS.linkedin}<span>${cleanUrl(p.linkedin)}</span></span>`);
  if (p.github) contactItems.push(`<span class="cv-contact-item">${ICONS.github}<span>${cleanUrl(p.github)}</span></span>`);

  const educationHtml = buildEducationPreviewHtml();
  const experienceHtml = buildExperiencePreviewHtml();
  const projectsHtml = buildProjectsPreviewHtml();
  const activitiesHtml = buildActivitiesPreviewHtml();
  const skillsHtml = buildSkillsPreviewHtml();
  const languagesHtml = buildLanguagesPreviewHtml();
  const awardsHtml = buildAwardsPreviewHtml();
  const certsHtml = buildCertsPreviewHtml();
  const interestsHtml = buildInterestsPreviewHtml();
  const referencesHtml = buildReferencesPreviewHtml();
  const qrCodeHtml = buildQrCodeHtml();

  preview.innerHTML = `
    <!-- RESUME HEADER -->
    <header class="cv-header">
      <div class="cv-header-left">
        <h1 class="cv-name">${escapeHtml(p.fullName || 'YOUR NAME')}</h1>
        <div class="cv-title">${escapeHtml(p.professionalTitle || 'PROFESSIONAL TITLE')}</div>
        <div class="cv-contact-row">
          ${contactItems.join('')}
        </div>
      </div>
      ${p.photo ? `
        <div class="cv-header-right">
          <div class="cv-photo-frame">
            <img src="${p.photo}" alt="${escapeHtml(p.fullName)}" class="cv-photo">
          </div>
        </div>
      ` : ''}
    </header>

    <!-- CAREER OBJECTIVE -->
    ${p.objective ? `
      <section class="cv-objective-section">
        <div class="cv-objective-title">Career Objective</div>
        <div class="cv-objective-text">${escapeHtml(p.objective)}</div>
      </section>
    ` : ''}

    <!-- TWO-COLUMN BODY LAYOUT -->
    <div class="cv-body-columns">
      <!-- LEFT COLUMN -->
      <div class="cv-column-left">
        ${educationHtml}
        ${experienceHtml}
        ${projectsHtml}
        ${activitiesHtml}
      </div>

      <!-- RIGHT COLUMN -->
      <div class="cv-column-right">
        ${skillsHtml}
        ${languagesHtml}
        ${awardsHtml}
        ${certsHtml}
        ${interestsHtml}
        ${referencesHtml}
        ${qrCodeHtml}
      </div>
    </div>
  `;

  // Render QR Code after DOM updates
  setTimeout(() => {
    const qrContainer = document.getElementById('cv-qr-code');
    if (qrContainer && typeof QRCode !== 'undefined') {
      const url = qrContainer.dataset.url;
      if (url) {
        qrContainer.innerHTML = '';
        try {
          new QRCode(qrContainer, {
            text: url,
            width: 70,
            height: 70,
            colorDark: '#0f172a',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.M
          });
        } catch (e) {
          console.warn('QR Code generation error:', e);
        }
      }
    }
  }, 50);
}

function buildEducationPreviewHtml() {
  if (!appState.education || appState.education.length === 0) return '';

  const entriesHtml = appState.education.map(edu => {
    let title = '';
    let institution = '';
    let meta = '';
    let details = edu.details || edu.achievements || '';

    if (edu.level === 'ssc') {
      title = `${edu.exam || 'SSC'} — ${edu.group || 'Science'}`;
      institution = `${edu.school || 'High School'}${edu.board ? ' (' + edu.board + ' Board)' : ''}`;
      meta = [
        edu.passingYear ? `Passing Year: ${edu.passingYear}` : '',
        edu.gpa ? `GPA: ${edu.gpa} / ${edu.scale || '5.00'}` : ''
      ].filter(Boolean).join(' • ');
    } else if (edu.level === 'hsc') {
      title = `${edu.exam || 'HSC'} — ${edu.group || 'Science'}`;
      institution = `${edu.college || 'College'}${edu.board ? ' (' + edu.board + ' Board)' : ''}`;
      meta = [
        edu.passingYear ? `Passing Year: ${edu.passingYear}` : '',
        edu.gpa ? `GPA: ${edu.gpa} / ${edu.scale || '5.00'}` : ''
      ].filter(Boolean).join(' • ');
    } else if (edu.level === 'diploma') {
      title = `Diploma in Engineering — ${edu.technology || 'Engineering'}`;
      institution = `${edu.institute || 'Polytechnic Institute'} (${edu.board || 'BTEB'})`;
      meta = [
        edu.passingYear ? `Passing Year: ${edu.passingYear}` : '',
        edu.gpa ? `CGPA: ${edu.gpa} / ${edu.scale || '4.00'}` : ''
      ].filter(Boolean).join(' • ');
    } else {
      const uniName = getUniversityDisplayName(edu);
      const deptName = getDepartmentDisplayName(edu);
      const degTitle = edu.customDegree || edu.degreeName || 'Bachelor Degree';

      title = degTitle;
      institution = [uniName, deptName].filter(Boolean).join(' — ');

      const yearString = edu.studentStatus === 'Currently Studying'
        ? `${edu.startYear || ''} – Present (Expected ${edu.endYear || 'Graduation'})`
        : [edu.startYear, edu.endYear].filter(Boolean).join(' – ');

      meta = [
        yearString,
        edu.gpa ? `CGPA: ${edu.gpa} / ${edu.scale || '4.00'}` : ''
      ].filter(Boolean).join(' • ');
    }

    return `
      <div class="cv-entry">
        <div class="cv-entry-header">
          <div class="cv-entry-title">${escapeHtml(title)}</div>
        </div>
        <div class="cv-entry-subtitle">${escapeHtml(institution)}</div>
        ${meta ? `<div class="cv-entry-meta">${escapeHtml(meta)}</div>` : ''}
        ${details ? `<div class="cv-entry-desc">${escapeHtml(details)}</div>` : ''}
      </div>
    `;
  }).join('');

  return `
    <section class="cv-section cv-section-education">
      <h2 class="cv-section-title">Education</h2>
      <div class="cv-section-content">
        ${entriesHtml}
      </div>
    </section>
  `;
}

function getUniversityDisplayName(edu) {
  if (edu.universityId === 'other') return edu.customUniversity || 'University';
  const universities = window.UNIVERSITIES_DATA || [];
  const u = universities.find(item => item.id === edu.universityId);
  return u ? `${u.name} (${u.shortName})` : (edu.customUniversity || 'University');
}

function getDepartmentDisplayName(edu) {
  if (edu.universityId === 'other' || edu.departmentId === 'other') {
    return edu.customDepartment || '';
  }
  const universities = window.UNIVERSITIES_DATA || [];
  const u = universities.find(item => item.id === edu.universityId);
  if (!u) return edu.customDepartment || '';
  const d = u.departments.find(dept => dept.id === edu.departmentId);
  return d ? d.name : (edu.customDepartment || '');
}

function buildExperiencePreviewHtml() {
  if (!appState.experience || appState.experience.length === 0) return '';
  const validEntries = appState.experience.filter(e => e.title || e.company || e.responsibilities);
  if (validEntries.length === 0) return '';

  const entriesHtml = validEntries.map(exp => {
    const dates = [
      exp.startDate,
      exp.isCurrent ? 'Present' : exp.endDate
    ].filter(Boolean).join(' – ');

    const metaParts = [
      exp.company,
      exp.employmentType,
      exp.location
    ].filter(Boolean).join(' • ');

    const bullets = (exp.responsibilities || '')
      .split('\n')
      .map(line => line.replace(/^[•\-\*]\s*/, '').trim())
      .filter(Boolean);

    return `
      <div class="cv-entry">
        <div class="cv-entry-header">
          <div class="cv-entry-title">${escapeHtml(exp.title || 'Position')}</div>
          ${dates ? `<div class="cv-entry-date">${escapeHtml(dates)}</div>` : ''}
        </div>
        <div class="cv-entry-subtitle">${escapeHtml(exp.company || '')}</div>
        ${metaParts ? `<div class="cv-entry-meta">${escapeHtml(metaParts)}</div>` : ''}
        ${bullets.length > 0 ? `
          <ul class="cv-bullet-list">
            ${bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    `;
  }).join('');

  return `
    <section class="cv-section cv-section-experience">
      <h2 class="cv-section-title">Work Experience</h2>
      <div class="cv-section-content">
        ${entriesHtml}
      </div>
    </section>
  `;
}

function buildProjectsPreviewHtml() {
  if (!appState.projects || appState.projects.length === 0) return '';
  const validEntries = appState.projects.filter(p => p.name || p.description);
  if (validEntries.length === 0) return '';

  const entriesHtml = validEntries.map(proj => `
    <div class="cv-entry">
      <div class="cv-entry-header">
        <div class="cv-entry-title">${escapeHtml(proj.name || 'Project')}</div>
        ${proj.duration ? `<div class="cv-entry-date">${escapeHtml(proj.duration)}</div>` : ''}
      </div>
      ${proj.technologies ? `<div class="cv-entry-meta"><strong>Tech:</strong> ${escapeHtml(proj.technologies)}</div>` : ''}
      ${proj.url ? `<div class="cv-entry-meta"><a href="${escapeHtml(proj.url)}" target="_blank" style="color:var(--teal-700); text-decoration:none;">${escapeHtml(cleanUrl(proj.url))}</a></div>` : ''}
      ${proj.description ? `<div class="cv-entry-desc">${escapeHtml(proj.description)}</div>` : ''}
    </div>
  `).join('');

  return `
    <section class="cv-section cv-section-projects">
      <h2 class="cv-section-title">Projects</h2>
      <div class="cv-section-content">
        ${entriesHtml}
      </div>
    </section>
  `;
}

function buildActivitiesPreviewHtml() {
  if (!appState.activities || appState.activities.length === 0) return '';
  const valid = appState.activities.filter(a => a.role || a.organization);
  if (valid.length === 0) return '';

  const entriesHtml = valid.map(act => `
    <div class="cv-entry">
      <div class="cv-entry-header">
        <div class="cv-entry-title">${escapeHtml(act.role || 'Member')}</div>
        ${act.duration ? `<div class="cv-entry-date">${escapeHtml(act.duration)}</div>` : ''}
      </div>
      <div class="cv-entry-subtitle">${escapeHtml(act.organization || '')}</div>
      ${act.description ? `<div class="cv-entry-desc">${escapeHtml(act.description)}</div>` : ''}
    </div>
  `).join('');

  return `
    <section class="cv-section cv-section-activities">
      <h2 class="cv-section-title">Activities &amp; Volunteering</h2>
      <div class="cv-section-content">
        ${entriesHtml}
      </div>
    </section>
  `;
}

function buildSkillsPreviewHtml() {
  if (!appState.skills || appState.skills.length === 0) return '';

  return `
    <section class="cv-section cv-section-skills">
      <h2 class="cv-section-title">Skills</h2>
      <div class="cv-skill-list">
        ${appState.skills.map(skill => `<span class="cv-skill-pill">${escapeHtml(skill)}</span>`).join('')}
      </div>
    </section>
  `;
}

function buildLanguagesPreviewHtml() {
  if (!appState.languages || appState.languages.length === 0) return '';
  const valid = appState.languages.filter(l => l.name);
  if (valid.length === 0) return '';

  return `
    <section class="cv-section cv-section-languages">
      <h2 class="cv-section-title">Languages</h2>
      <div class="cv-lang-list">
        ${valid.map(l => `
          <div class="cv-lang-item">
            <span class="cv-lang-name">${escapeHtml(l.name)}</span>
            <span class="cv-lang-level">${escapeHtml(l.proficiency || '')}</span>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function buildAwardsPreviewHtml() {
  if (!appState.awards || appState.awards.length === 0) return '';
  const valid = appState.awards.filter(a => a.name);
  if (valid.length === 0) return '';

  return `
    <section class="cv-section cv-section-awards">
      <h2 class="cv-section-title">Honors &amp; Awards</h2>
      <div class="cv-section-content">
        ${valid.map(a => `
          <div class="cv-entry">
            <div class="cv-entry-header">
              <div class="cv-entry-title">${escapeHtml(a.name)}</div>
              ${a.year ? `<div class="cv-entry-date">${escapeHtml(a.year)}</div>` : ''}
            </div>
            ${a.issuer ? `<div class="cv-entry-subtitle">${escapeHtml(a.issuer)}</div>` : ''}
            ${a.description ? `<div class="cv-entry-desc">${escapeHtml(a.description)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function buildCertsPreviewHtml() {
  if (!appState.certifications || appState.certifications.length === 0) return '';
  const valid = appState.certifications.filter(c => c.name);
  if (valid.length === 0) return '';

  return `
    <section class="cv-section cv-section-certs">
      <h2 class="cv-section-title">Certifications</h2>
      <div class="cv-section-content">
        ${valid.map(c => `
          <div class="cv-entry">
            <div class="cv-entry-header">
              <div class="cv-entry-title">${escapeHtml(c.name)}</div>
              ${c.year ? `<div class="cv-entry-date">${escapeHtml(c.year)}</div>` : ''}
            </div>
            ${c.issuer ? `<div class="cv-entry-subtitle">${escapeHtml(c.issuer)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function buildInterestsPreviewHtml() {
  if (!appState.interests || appState.interests.length === 0) return '';

  return `
    <section class="cv-section cv-section-interests">
      <h2 class="cv-section-title">Interests</h2>
      <div class="cv-skill-list">
        ${appState.interests.map(item => `<span class="cv-skill-pill">${escapeHtml(item)}</span>`).join('')}
      </div>
    </section>
  `;
}

function buildReferencesPreviewHtml() {
  if (!appState.references || appState.references.length === 0) return '';
  const valid = appState.references.filter(r => r.name);
  if (valid.length === 0) return '';

  return `
    <section class="cv-section cv-section-references">
      <h2 class="cv-section-title">References</h2>
      <div class="cv-section-content">
        ${valid.map(r => `
          <div class="cv-entry">
            <div class="cv-entry-title">${escapeHtml(r.name)}</div>
            <div class="cv-entry-subtitle">${escapeHtml([r.title, r.company].filter(Boolean).join(', '))}</div>
            ${r.relationship ? `<div class="cv-entry-meta"><strong>Relationship:</strong> ${escapeHtml(r.relationship)}</div>` : ''}
            <div class="cv-entry-meta">${[r.email, r.phone].filter(Boolean).map(c => escapeHtml(c)).join(' • ')}</div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

// =============================================================================
// 18. CLIENT-SIDE PDF GENERATION
// =============================================================================

function generatePdf() {
  const resumeEl = document.getElementById('resume-preview');
  const modal = document.getElementById('pdf-progress-modal');
  const statusEl = document.getElementById('pdf-progress-status');

  if (!resumeEl) return;

  if (modal) modal.style.display = 'flex';
  if (statusEl) statusEl.textContent = 'Preparing high-resolution A4 layout and embedding fonts...';

  const userFullName = appState.personal.fullName || 'My_CV';
  const cleanPdfName = (sanitizeFilename(userFullName) || 'CV') + '_CV.pdf';

  const waitForResources = () => {
    const promises = [];
    if (document.fonts && document.fonts.ready) {
      promises.push(document.fonts.ready);
    }
    const imgs = resumeEl.querySelectorAll('img');
    imgs.forEach(img => {
      if (!img.complete) {
        promises.push(new Promise(resolve => {
          img.onload = resolve;
          img.onerror = resolve;
        }));
      }
    });
    return Promise.all(promises);
  };

  waitForResources().then(() => {
    if (typeof window.html2pdf !== 'function') {
      if (modal) modal.style.display = 'none';
      showToast('External PDF engine unavailable. Opening system print dialog...', 'info');
      window.print();
      return;
    }

    if (statusEl) statusEl.textContent = 'Rendering vector elements and compiling PDF pages...';

    const opt = {
      margin: [10, 10, 10, 10],
      filename: cleanPdfName,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true,
        logging: false,
        scrollY: 0,
        windowWidth: 794
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait'
      },
      pagebreak: {
        mode: ['avoid-all', 'css', 'legacy']
      }
    };

    const originalShadow = resumeEl.style.boxShadow;
    resumeEl.style.boxShadow = 'none';

    window.html2pdf().set(opt).from(resumeEl).save().then(() => {
      resumeEl.style.boxShadow = originalShadow;
      if (modal) modal.style.display = 'none';
      showToast(`Success! Downloaded ${cleanPdfName}`, 'success');
    }).catch(err => {
      console.error('html2pdf generation error:', err);
      resumeEl.style.boxShadow = originalShadow;
      if (modal) modal.style.display = 'none';
      showToast('PDF compilation failed. Use the "Print" button to save as PDF.', 'danger');
    });
  }).catch(err => {
    console.error('Resource loading error:', err);
    if (modal) modal.style.display = 'none';
    window.print();
  });
}

// =============================================================================
// 19. PWA INSTALLATION, IOS GUIDANCE & SERVICE WORKER
// =============================================================================

function bindPwaInstallation() {
  const pwaModal = document.getElementById('pwa-install-modal');
  const btnPwaInstall = document.getElementById('btn-pwa-install');
  const btnPwaSkip = document.getElementById('btn-pwa-skip');
  const btnInstallHeader = document.getElementById('btn-install-header');
  const iosModal = document.getElementById('ios-install-modal');

  const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;

    if (btnInstallHeader && !isStandalone) {
      btnInstallHeader.style.display = 'inline-flex';
    }

    const isDismissed = sessionStorage.getItem('pwa_prompt_dismissed');
    if (!isDismissed && pwaModal && !isStandalone) {
      setTimeout(() => {
        pwaModal.style.display = 'flex';
      }, 1500);
    }
  });

  if (btnPwaInstall) {
    btnPwaInstall.addEventListener('click', () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.then(choice => {
          if (choice.outcome === 'accepted') {
            showToast('Thank you for installing CV Maker!', 'success');
            if (btnInstallHeader) btnInstallHeader.style.display = 'none';
          }
          deferredInstallPrompt = null;
          if (pwaModal) pwaModal.style.display = 'none';
        });
      }
    });
  }

  if (btnPwaSkip) {
    btnPwaSkip.addEventListener('click', () => {
      sessionStorage.setItem('pwa_prompt_dismissed', 'true');
      if (pwaModal) pwaModal.style.display = 'none';
    });
  }

  if (btnInstallHeader) {
    btnInstallHeader.addEventListener('click', () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.then(choice => {
          if (choice.outcome === 'accepted') {
            showToast('CV Maker installed!', 'success');
            btnInstallHeader.style.display = 'none';
          }
          deferredInstallPrompt = null;
        });
      } else if (isIos && iosModal) {
        iosModal.style.display = 'flex';
      } else {
        showToast('To install, use your browser menu and choose "Install App" or "Add to Home Screen".', 'info');
      }
    });
  }

  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('sw.js').then(() => {}).catch(err => {
      console.warn('Service worker registration failed:', err);
    });
  }
}

// =============================================================================
// 20. ZOOM & RESPONSIVE PREVIEW SCALING
// =============================================================================

function bindZoomControls() {
  const btnZoomIn = document.getElementById('btn-zoom-in');
  const btnZoomOut = document.getElementById('btn-zoom-out');
  const btnZoomFit = document.getElementById('btn-zoom-fit');

  if (btnZoomIn) {
    btnZoomIn.addEventListener('click', () => {
      zoomScale = Math.min(zoomScale + 0.1, 1.4);
      applyZoom();
    });
  }

  if (btnZoomOut) {
    btnZoomOut.addEventListener('click', () => {
      zoomScale = Math.max(zoomScale - 0.1, 0.4);
      applyZoom();
    });
  }

  if (btnZoomFit) {
    btnZoomFit.addEventListener('click', () => {
      setupResponsivePreviewZoom();
    });
  }
}

function applyZoom() {
  const wrapper = document.getElementById('resume-sheet-wrapper');
  const label = document.getElementById('zoom-level-text');
  const sheet = document.getElementById('resume-preview');
  if (wrapper) {
    wrapper.style.transform = `scale(${zoomScale})`;
    wrapper.style.transformOrigin = 'top center';

    // Crucial for mobile: adjust margins so scaled A4 sheet occupies its exact scaled bounding box
    // This prevents horizontal overflow scrollbars and huge blank spaces at bottom!
    if (zoomScale < 1) {
      const baseWidth = 794;
      const currentHeight = sheet ? Math.max(sheet.offsetHeight, 1123) : 1123;
      const marginX = (baseWidth * (zoomScale - 1)) / 2;
      const marginY = currentHeight * (zoomScale - 1);
      wrapper.style.marginLeft = `${marginX}px`;
      wrapper.style.marginRight = `${marginX}px`;
      wrapper.style.marginBottom = `${marginY}px`;
    } else {
      wrapper.style.marginLeft = '';
      wrapper.style.marginRight = '';
      wrapper.style.marginBottom = '';
    }
  }
  if (label) {
    label.textContent = `${Math.round(zoomScale * 100)}%`;
  }
}

function setupResponsivePreviewZoom() {
  const viewport = document.getElementById('preview-viewport');
  if (!viewport) return;

  const viewportWidth = viewport.clientWidth - 16;
  const a4Width = 794;

  if (viewportWidth < a4Width) {
    zoomScale = Math.max(viewportWidth / a4Width, 0.35);
  } else {
    zoomScale = 1.0;
  }
  applyZoom();
}

function handleViewportResize() {
  if (window.innerWidth < 1024) {
    setupResponsivePreviewZoom();
  }
}

// =============================================================================
// 21. MOBILE TABS, FLOATING BOTTOM BAR & SECTION CHIPS (SMOOTH PHONE UX)
// =============================================================================

function switchToEditorView() {
  const tabEditor = document.getElementById('tab-btn-editor');
  const tabPreview = document.getElementById('tab-btn-preview');
  const colEditor = document.getElementById('editor-container');
  const colPreview = document.getElementById('preview-container');
  const mobBarEdit = document.getElementById('mob-bar-edit');
  const mobBarPreview = document.getElementById('mob-bar-preview');

  if (tabEditor) {
    tabEditor.classList.add('active');
    tabEditor.setAttribute('aria-selected', 'true');
  }
  if (tabPreview) {
    tabPreview.classList.remove('active');
    tabPreview.setAttribute('aria-selected', 'false');
  }
  if (mobBarEdit) mobBarEdit.classList.add('active');
  if (mobBarPreview) mobBarPreview.classList.remove('active');

  if (colEditor) colEditor.classList.remove('mobile-hidden');
  if (colPreview) colPreview.classList.add('mobile-hidden');
}

function switchToPreviewView() {
  const tabEditor = document.getElementById('tab-btn-editor');
  const tabPreview = document.getElementById('tab-btn-preview');
  const colEditor = document.getElementById('editor-container');
  const colPreview = document.getElementById('preview-container');
  const mobBarEdit = document.getElementById('mob-bar-edit');
  const mobBarPreview = document.getElementById('mob-bar-preview');

  if (tabPreview) {
    tabPreview.classList.add('active');
    tabPreview.setAttribute('aria-selected', 'true');
  }
  if (tabEditor) {
    tabEditor.classList.remove('active');
    tabEditor.setAttribute('aria-selected', 'false');
  }
  if (mobBarPreview) mobBarPreview.classList.add('active');
  if (mobBarEdit) mobBarEdit.classList.remove('active');

  if (colPreview) colPreview.classList.remove('mobile-hidden');
  if (colEditor) colEditor.classList.add('mobile-hidden');

  setTimeout(setupResponsivePreviewZoom, 60);

  if (colPreview) {
    colPreview.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function bindMobileTabs() {
  const tabEditor = document.getElementById('tab-btn-editor');
  const tabPreview = document.getElementById('tab-btn-preview');
  const colPreview = document.getElementById('preview-container');

  if (tabEditor) {
    tabEditor.addEventListener('click', switchToEditorView);
  }
  if (tabPreview) {
    tabPreview.addEventListener('click', switchToPreviewView);
  }

  if (window.innerWidth < 1024 && colPreview) {
    colPreview.classList.add('mobile-hidden');
  }
}

function bindMobileBottomBar() {
  const mobEdit = document.getElementById('mob-bar-edit');
  const mobPreview = document.getElementById('mob-bar-preview');
  const mobPdf = document.getElementById('mob-bar-pdf');
  const mobTemplate = document.getElementById('mob-bar-template');

  if (mobEdit) {
    mobEdit.addEventListener('click', () => {
      switchToEditorView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (mobPreview) {
    mobPreview.addEventListener('click', () => {
      switchToPreviewView();
    });
  }

  if (mobPdf) {
    mobPdf.addEventListener('click', () => {
      downloadResumePdf();
    });
  }

  if (mobTemplate) {
    mobTemplate.addEventListener('click', () => {
      const templates = ['classic-teal', 'modern-pro', 'simple-ats', 'minimalist', 'creative'];
      const currentIdx = templates.indexOf(appState.selectedTemplate || 'classic-teal');
      const nextTemplate = templates[(currentIdx + 1) % templates.length];
      
      const btn = document.querySelector(`.template-pill[data-template="${nextTemplate}"]`);
      if (btn) {
        btn.click();
      } else {
        setTemplate(nextTemplate);
      }
      showToast(`Switched template to ${formatTemplateName(nextTemplate)}`, 'info');
    });
  }
}

function formatTemplateName(tpl) {
  const names = {
    'classic-teal': 'Classic Teal',
    'modern-pro': 'Modern Pro',
    'simple-ats': 'Simple ATS',
    'minimalist': 'Minimalist',
    'creative': 'Creative Indigo'
  };
  return names[tpl] || tpl;
}

function bindSectionChips() {
  const chips = document.querySelectorAll('.section-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const targetId = chip.getAttribute('data-target');
      if (!targetId) return;

      switchToEditorView();

      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const targetCard = document.getElementById(targetId);
      if (targetCard) {
        targetCard.classList.remove('collapsed');
        const offset = 120;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elemRect = targetCard.getBoundingClientRect().top;
        const targetPosition = elemRect - bodyRect - offset;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });
}

function bindSectionStepNav() {
  const sectionSequence = [
    { id: 'sec-personal', title: 'Personal Info', next: 'sec-objective' },
    { id: 'sec-objective', title: 'Objective', prev: 'sec-personal', next: 'sec-education' },
    { id: 'sec-education', title: 'Education', prev: 'sec-objective', next: 'sec-experience' },
    { id: 'sec-experience', title: 'Experience', prev: 'sec-education', next: 'sec-projects' },
    { id: 'sec-projects', title: 'Projects', prev: 'sec-experience', next: 'sec-skills' },
    { id: 'sec-skills', title: 'Skills', prev: 'sec-projects', next: 'sec-languages' },
    { id: 'sec-languages', title: 'Languages', prev: 'sec-skills', next: 'sec-certifications' },
    { id: 'sec-certifications', title: 'Certifications', prev: 'sec-languages', next: 'sec-awards' },
    { id: 'sec-awards', title: 'Awards', prev: 'sec-certifications', next: 'sec-activities' },
    { id: 'sec-activities', title: 'Activities', prev: 'sec-awards', next: 'sec-references' },
    { id: 'sec-references', title: 'References', prev: 'sec-activities', next: 'sec-cover-letter' },
    { id: 'sec-cover-letter', title: 'Cover Letter', prev: 'sec-references' }
  ];

  sectionSequence.forEach(sec => {
    const card = document.getElementById(sec.id);
    if (!card) return;
    const body = card.querySelector('.form-section-body');
    if (!body || body.querySelector('.section-step-nav')) return;

    const nav = document.createElement('div');
    nav.className = 'section-step-nav';

    if (sec.prev) {
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'step-nav-btn';
      prevBtn.innerHTML = `← Back`;
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        card.classList.add('collapsed');
        const prevCard = document.getElementById(sec.prev);
        if (prevCard) {
          prevCard.classList.remove('collapsed');
          prevCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          highlightActiveChip(sec.prev);
        }
      });
      nav.appendChild(prevBtn);
    }

    if (sec.next) {
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'step-nav-btn btn-next';
      nextBtn.innerHTML = `Next Section →`;
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        card.classList.add('collapsed');
        const nextCard = document.getElementById(sec.next);
        if (nextCard) {
          nextCard.classList.remove('collapsed');
          nextCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          highlightActiveChip(sec.next);
        }
      });
      nav.appendChild(nextBtn);
    } else {
      const previewBtn = document.createElement('button');
      previewBtn.type = 'button';
      previewBtn.className = 'step-nav-btn btn-next';
      previewBtn.innerHTML = `👁️ View Live CV Preview`;
      previewBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        switchToPreviewView();
      });
      nav.appendChild(previewBtn);
    }

    body.appendChild(nav);
  });
}

function highlightActiveChip(targetId) {
  const chips = document.querySelectorAll('.section-chip');
  chips.forEach(c => {
    if (c.getAttribute('data-target') === targetId) {
      c.classList.add('active');
      c.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    } else {
      c.classList.remove('active');
    }
  });
}


function bindNavigationEvents() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', !isExpanded);
      if (!isExpanded) {
        navMenu.style.display = 'flex';
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '64px';
        navMenu.style.left = '0';
        navMenu.style.width = '100%';
        navMenu.style.background = '#ffffff';
        navMenu.style.padding = '1rem';
        navMenu.style.boxShadow = 'var(--shadow-md)';
      } else {
        navMenu.style.display = 'none';
      }
    });
  }

  const btnBuildCv = document.getElementById('btn-build-cv');
  if (btnBuildCv) {
    btnBuildCv.addEventListener('click', () => {
      const editorSec = document.getElementById('editor-section');
      if (editorSec) {
        editorSec.scrollIntoView({ behavior: 'smooth' });
        const tabEditor = document.getElementById('tab-btn-editor');
        if (tabEditor) tabEditor.click();
      }
    });
  }
}

function bindModals() {
  const navAbout = document.getElementById('nav-about-btn');
  const aboutModal = document.getElementById('about-modal');
  const btnCloseAbout = document.getElementById('btn-close-about-modal');
  const btnAboutGotIt = document.getElementById('btn-about-got-it');

  const openAbout = (e) => {
    if (e) e.preventDefault();
    if (aboutModal) aboutModal.style.display = 'flex';
  };
  const closeAbout = () => {
    if (aboutModal) aboutModal.style.display = 'none';
  };

  if (navAbout) navAbout.addEventListener('click', openAbout);
  if (btnCloseAbout) btnCloseAbout.addEventListener('click', closeAbout);
  if (btnAboutGotIt) btnAboutGotIt.addEventListener('click', closeAbout);

  const iosModal = document.getElementById('ios-install-modal');
  const btnCloseIos = document.getElementById('btn-close-ios-modal');
  const btnDoneIos = document.getElementById('btn-close-ios-guide');
  const closeIos = () => {
    if (iosModal) iosModal.style.display = 'none';
  };
  if (btnCloseIos) btnCloseIos.addEventListener('click', closeIos);
  if (btnDoneIos) btnDoneIos.addEventListener('click', closeIos);
}

// =============================================================================
// 22. TOAST NOTIFICATIONS & SANITIZATION UTILITIES
// =============================================================================

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function sanitizeFilename(name) {
  if (!name) return 'CV';
  return name.replace(/[^a-zA-Z0-9_\-]/g, '_').replace(/_+/g, '_').trim();
}

function cleanUrl(url) {
  if (!url) return '';
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}
