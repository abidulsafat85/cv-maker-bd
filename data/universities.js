/**
 * Bangladesh University-Specific Department and Degree Database
 * Officially verified data for major universities in Bangladesh (15 top universities).
 *
 * Source: Official university websites (verified 2024-2026).
 */

const UNIVERSITIES_DATA = [
  {
    id: "diu",
    name: "Daffodil International University",
    shortName: "DIU",
    officialWebsite: "https://daffodilvarsity.edu.bd/",
    lastVerified: "2024-11",
    departments: [
      {
        id: "diu-swe",
        name: "Department of Software Engineering",
        programs: [
          { degreeName: "B.Sc. in Software Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Software Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "diu-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. in Computer Science and Engineering (CSE)", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Computer Science and Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "diu-itm",
        name: "Department of Information Technology & Management",
        programs: [
          { degreeName: "B.Sc. in Information Technology & Management (ITM)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "diu-eee",
        name: "Department of Electrical and Electronic Engineering",
        programs: [
          { degreeName: "B.Sc. in Electrical and Electronic Engineering (EEE)", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Electrical and Electronic Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "diu-ce",
        name: "Department of Civil Engineering",
        programs: [
          { degreeName: "B.Sc. in Civil Engineering", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "diu-te",
        name: "Department of Textile Engineering",
        programs: [
          { degreeName: "B.Sc. in Textile Engineering", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "diu-bba",
        name: "Department of Business Administration",
        programs: [
          { degreeName: "Bachelor of Business Administration (BBA)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Business Administration (MBA)", academicLevel: "Postgraduate" },
          { degreeName: "Executive MBA (EMBA)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "diu-eng",
        name: "Department of English",
        programs: [
          { degreeName: "B.A. (Hons.) in English", academicLevel: "Undergraduate" },
          { degreeName: "M.A. in English", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "diu-pharm",
        name: "Department of Pharmacy",
        programs: [
          { degreeName: "Bachelor of Pharmacy (B.Pharm)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Pharmacy (M.Pharm)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "diu-law",
        name: "Department of Law",
        programs: [
          { degreeName: "LL.B. (Honours)", academicLevel: "Undergraduate" },
          { degreeName: "LL.M.", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "diu-jmc",
        name: "Department of Journalism, Media and Communication",
        programs: [
          { degreeName: "BSS in Journalism, Media and Communication (JMC)", academicLevel: "Undergraduate" },
          { degreeName: "MSS in Journalism, Media and Communication", academicLevel: "Postgraduate" }
        ]
      }
    ]
  },
  {
    id: "nsu",
    name: "North South University",
    shortName: "NSU",
    officialWebsite: "http://www.northsouth.edu/",
    lastVerified: "2024-10",
    departments: [
      {
        id: "nsu-ece",
        name: "Department of Electrical and Computer Engineering",
        programs: [
          { degreeName: "B.Sc. in Computer Science and Engineering (CSE)", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Electrical and Electronic Engineering (EEE)", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Computer Science and Engineering", academicLevel: "Postgraduate" },
          { degreeName: "M.Sc. in Electrical and Electronic Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "nsu-mgmt",
        name: "Department of Management",
        programs: [
          { degreeName: "Bachelor of Business Administration (BBA)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Business Administration (MBA)", academicLevel: "Postgraduate" },
          { degreeName: "Executive MBA (EMBA)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "nsu-econ",
        name: "Department of Economics",
        programs: [
          { degreeName: "B.S. in Economics", academicLevel: "Undergraduate" },
          { degreeName: "M.S. in Economics", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "nsu-eng",
        name: "Department of English and Modern Languages",
        programs: [
          { degreeName: "B.A. in English", academicLevel: "Undergraduate" },
          { degreeName: "M.A. in English", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "nsu-pharm",
        name: "Department of Pharmaceutical Sciences",
        programs: [
          { degreeName: "Bachelor of Pharmacy (B.Pharm Professional)", academicLevel: "Undergraduate" },
          { degreeName: "M.S. in Pharmaceutical Sciences", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "nsu-cee",
        name: "Department of Civil and Environmental Engineering",
        programs: [
          { degreeName: "B.Sc. in Civil and Environmental Engineering (CEE)", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Civil and Environmental Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "nsu-arch",
        name: "Department of Architecture",
        programs: [
          { degreeName: "Bachelor of Architecture (B.Arch)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "nsu-biochem",
        name: "Department of Biochemistry and Microbiology",
        programs: [
          { degreeName: "B.Sc. in Biochemistry and Biotechnology", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Microbiology", academicLevel: "Undergraduate" },
          { degreeName: "M.S. in Biotechnology", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "nsu-law",
        name: "Department of Law",
        programs: [
          { degreeName: "LL.B. (Honours)", academicLevel: "Undergraduate" },
          { degreeName: "LL.M.", academicLevel: "Postgraduate" }
        ]
      }
    ]
  },
  {
    id: "bracu",
    name: "BRAC University",
    shortName: "BRACU",
    officialWebsite: "https://www.bracu.ac.bd/",
    lastVerified: "2024-11",
    departments: [
      {
        id: "bracu-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. in Computer Science and Engineering (CSE)", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Computer Science (CS)", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Computer Science and Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "bracu-eee",
        name: "Department of Electrical and Electronic Engineering",
        programs: [
          { degreeName: "B.Sc. in Electrical and Electronic Engineering (EEE)", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Electronic and Communication Engineering (ECE)", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Electrical and Electronic Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "bracu-bbs",
        name: "BRAC Business School",
        programs: [
          { degreeName: "Bachelor of Business Administration (BBA)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Business Administration (MBA)", academicLevel: "Postgraduate" },
          { degreeName: "Executive MBA (EMBA)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "bracu-eng",
        name: "Department of English and Humanities",
        programs: [
          { degreeName: "B.A. in English", academicLevel: "Undergraduate" },
          { degreeName: "M.A. in English", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "bracu-mns",
        name: "Department of Mathematics and Natural Sciences",
        programs: [
          { degreeName: "B.Sc. in Biotechnology", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Microbiology", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Applied Physics and Electronics", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Mathematics", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Biotechnology", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "bracu-pharm",
        name: "Department of Pharmacy",
        programs: [
          { degreeName: "Bachelor of Pharmacy (B.Pharm Hons)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "bracu-arch",
        name: "Department of Architecture",
        programs: [
          { degreeName: "Bachelor of Architecture (B.Arch)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "bracu-ess",
        name: "Department of Economics and Social Sciences",
        programs: [
          { degreeName: "BSS in Economics", academicLevel: "Undergraduate" },
          { degreeName: "BSS in Anthropology", academicLevel: "Undergraduate" },
          { degreeName: "MSS in Early Childhood Development", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "bracu-law",
        name: "School of Law",
        programs: [
          { degreeName: "LL.B. (Honours)", academicLevel: "Undergraduate" },
          { degreeName: "LL.M.", academicLevel: "Postgraduate" }
        ]
      }
    ]
  },
  {
    id: "iub",
    name: "Independent University, Bangladesh",
    shortName: "IUB",
    officialWebsite: "http://www.iub.edu.bd/",
    lastVerified: "2024-10",
    departments: [
      {
        id: "iub-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. in Computer Science and Engineering (CSE)", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Computer Engineering (CE)", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Computer Science (CS)", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Computer Science", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "iub-eee",
        name: "Department of Electrical and Electronic Engineering",
        programs: [
          { degreeName: "B.Sc. in Electrical and Electronic Engineering (EEE)", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Electronic and Telecommunication Engineering (ETE)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "iub-sbe",
        name: "School of Business and Entrepreneurship",
        programs: [
          { degreeName: "Bachelor of Business Administration (BBA)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Business Administration (MBA)", academicLevel: "Postgraduate" },
          { degreeName: "Executive MBA (EMBA)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "iub-phys",
        name: "Department of Physical Sciences",
        programs: [
          { degreeName: "B.Sc. in Mathematics", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Physics", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "iub-life",
        name: "Department of Life Sciences",
        programs: [
          { degreeName: "B.Sc. in Biochemistry and Biotechnology", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Microbiology", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "iub-media",
        name: "Department of Media and Communication",
        programs: [
          { degreeName: "BSS in Media and Communication", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "iub-eng",
        name: "Department of English and Modern Languages",
        programs: [
          { degreeName: "B.A. in English Literature", academicLevel: "Undergraduate" },
          { degreeName: "B.A. in English Language Teaching (ELT)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "iub-law",
        name: "Department of Law",
        programs: [
          { degreeName: "LL.B. (Honours)", academicLevel: "Undergraduate" }
        ]
      }
    ]
  },
  {
    id: "ewu",
    name: "East West University",
    shortName: "EWU",
    officialWebsite: "https://www.ewubd.edu/",
    lastVerified: "2024-09",
    departments: [
      {
        id: "ewu-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. in Computer Science and Engineering (CSE)", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Computer Science and Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ewu-eee",
        name: "Department of Electrical and Electronic Engineering",
        programs: [
          { degreeName: "B.Sc. in Electrical and Electronic Engineering (EEE)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "ewu-bba",
        name: "Department of Business Administration",
        programs: [
          { degreeName: "Bachelor of Business Administration (BBA)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Business Administration (MBA)", academicLevel: "Postgraduate" },
          { degreeName: "Executive MBA (EMBA)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ewu-econ",
        name: "Department of Economics",
        programs: [
          { degreeName: "BSS in Economics", academicLevel: "Undergraduate" },
          { degreeName: "MSS in Economics", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ewu-eng",
        name: "Department of English",
        programs: [
          { degreeName: "B.A. in English", academicLevel: "Undergraduate" },
          { degreeName: "M.A. in English", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ewu-pharm",
        name: "Department of Pharmacy",
        programs: [
          { degreeName: "Bachelor of Pharmacy (B.Pharm)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Pharmacy (M.Pharm)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ewu-islm",
        name: "Department of Information Studies",
        programs: [
          { degreeName: "B.A. in Information Studies", academicLevel: "Undergraduate" },
          { degreeName: "M.A. in Information Studies", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ewu-ce",
        name: "Department of Civil Engineering",
        programs: [
          { degreeName: "B.Sc. in Civil Engineering", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "ewu-mps",
        name: "Department of Mathematical and Physical Sciences",
        programs: [
          { degreeName: "B.Sc. in Applied Statistics", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Data Science", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "ewu-law",
        name: "Department of Law",
        programs: [
          { degreeName: "LL.B. (Honours)", academicLevel: "Undergraduate" },
          { degreeName: "LL.M.", academicLevel: "Postgraduate" }
        ]
      }
    ]
  },
  {
    id: "aiub",
    name: "American International University-Bangladesh",
    shortName: "AIUB",
    officialWebsite: "https://www.aiub.edu/",
    lastVerified: "2024-10",
    departments: [
      {
        id: "aiub-cs",
        name: "Department of Computer Science",
        programs: [
          { degreeName: "B.Sc. in Computer Science and Engineering (CSE)", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Computer Science and Information Technology (CSIT)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Science in Computer Science (MSCS)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "aiub-eng",
        name: "Department of Engineering",
        programs: [
          { degreeName: "B.Sc. in Electrical and Electronic Engineering (EEE)", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Computer Engineering (CoE)", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Industrial and Production Engineering (IPE)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Engineering in Electrical and Electronic Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "aiub-fba",
        name: "Faculty of Business Administration",
        programs: [
          { degreeName: "Bachelor of Business Administration (BBA)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Business Administration (MBA)", academicLevel: "Postgraduate" },
          { degreeName: "Executive MBA (EMBA)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "aiub-arch",
        name: "Department of Architecture",
        programs: [
          { degreeName: "Bachelor of Architecture (B.Arch)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "aiub-fass",
        name: "Faculty of Arts and Social Sciences",
        programs: [
          { degreeName: "B.A. in English", academicLevel: "Undergraduate" },
          { degreeName: "BSS in Media and Mass Communication (MMC)", academicLevel: "Undergraduate" },
          { degreeName: "BSS in Economics", academicLevel: "Undergraduate" },
          { degreeName: "LL.B. (Honours)", academicLevel: "Undergraduate" },
          { degreeName: "LL.M.", academicLevel: "Postgraduate" }
        ]
      }
    ]
  },
  {
    id: "du",
    name: "University of Dhaka",
    shortName: "DU",
    officialWebsite: "https://www.du.ac.bd/",
    lastVerified: "2024-11",
    departments: [
      {
        id: "du-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. (Engg.) in Computer Science and Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. (Engg.) in Computer Science and Engineering", academicLevel: "Postgraduate" },
          { degreeName: "Ph.D. in Computer Science and Engineering", academicLevel: "Doctoral" }
        ]
      },
      {
        id: "du-iit",
        name: "Institute of Information Technology (IIT)",
        programs: [
          { degreeName: "B.Sc. in Software Engineering (BSSE)", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Software Engineering (MSSE)", academicLevel: "Postgraduate" },
          { degreeName: "Master of Information Technology (MIT)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "du-eee",
        name: "Department of Electrical and Electronic Engineering",
        programs: [
          { degreeName: "B.Sc. (Engg.) in Electrical and Electronic Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. (Engg.) in Electrical and Electronic Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "du-fbs",
        name: "Faculty of Business Studies",
        programs: [
          { degreeName: "BBA in Finance", academicLevel: "Undergraduate" },
          { degreeName: "BBA in Accounting & Information Systems", academicLevel: "Undergraduate" },
          { degreeName: "BBA in Marketing", academicLevel: "Undergraduate" },
          { degreeName: "BBA in Management", academicLevel: "Undergraduate" },
          { degreeName: "MBA in Finance", academicLevel: "Postgraduate" },
          { degreeName: "MBA in Accounting & Information Systems", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "du-econ",
        name: "Department of Economics",
        programs: [
          { degreeName: "BSS in Economics", academicLevel: "Undergraduate" },
          { degreeName: "MSS in Economics", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "du-eng",
        name: "Department of English",
        programs: [
          { degreeName: "B.A. (Hons.) in English", academicLevel: "Undergraduate" },
          { degreeName: "M.A. in English", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "du-law",
        name: "Department of Law",
        programs: [
          { degreeName: "LL.B. (Honours)", academicLevel: "Undergraduate" },
          { degreeName: "LL.M.", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "du-pharm",
        name: "Faculty of Pharmacy",
        programs: [
          { degreeName: "Bachelor of Pharmacy (B.Pharm Professional)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Pharmacy (M.Pharm)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "du-phys",
        name: "Department of Physics",
        programs: [
          { degreeName: "B.Sc. (Hons.) in Physics", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Physics", academicLevel: "Postgraduate" }
        ]
      }
    ]
  },
  {
    id: "buet",
    name: "Bangladesh University of Engineering and Technology",
    shortName: "BUET",
    officialWebsite: "https://www.buet.ac.bd/",
    lastVerified: "2024-11",
    departments: [
      {
        id: "buet-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. in Computer Science and Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Computer Science and Engineering", academicLevel: "Postgraduate" },
          { degreeName: "Ph.D. in Computer Science and Engineering", academicLevel: "Doctoral" }
        ]
      },
      {
        id: "buet-eee",
        name: "Department of Electrical and Electronic Engineering",
        programs: [
          { degreeName: "B.Sc. in Electrical and Electronic Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Electrical and Electronic Engineering", academicLevel: "Postgraduate" },
          { degreeName: "Ph.D. in EEE", academicLevel: "Doctoral" }
        ]
      },
      {
        id: "buet-ce",
        name: "Department of Civil Engineering",
        programs: [
          { degreeName: "B.Sc. in Civil Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Civil Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "buet-me",
        name: "Department of Mechanical Engineering",
        programs: [
          { degreeName: "B.Sc. in Mechanical Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Mechanical Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "buet-che",
        name: "Department of Chemical Engineering",
        programs: [
          { degreeName: "B.Sc. in Chemical Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Chemical Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "buet-ipe",
        name: "Department of Industrial and Production Engineering",
        programs: [
          { degreeName: "B.Sc. in Industrial and Production Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Industrial and Production Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "buet-bme",
        name: "Department of Biomedical Engineering",
        programs: [
          { degreeName: "B.Sc. in Biomedical Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Biomedical Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "buet-arch",
        name: "Department of Architecture",
        programs: [
          { degreeName: "Bachelor of Architecture (B.Arch)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Architecture (M.Arch)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "buet-urp",
        name: "Department of Urban and Regional Planning",
        programs: [
          { degreeName: "Bachelor of Urban and Regional Planning (BURP)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Urban and Regional Planning (MURP)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "buet-mme",
        name: "Department of Materials and Metallurgical Engineering",
        programs: [
          { degreeName: "B.Sc. in Materials and Metallurgical Engineering", academicLevel: "Undergraduate" }
        ]
      }
    ]
  },
  {
    id: "cuet",
    name: "Chittagong University of Engineering and Technology",
    shortName: "CUET",
    officialWebsite: "https://www.cuet.ac.bd/",
    lastVerified: "2024-11",
    departments: [
      {
        id: "cuet-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. in Computer Science and Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Computer Science and Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "cuet-eee",
        name: "Department of Electrical and Electronic Engineering",
        programs: [
          { degreeName: "B.Sc. in Electrical and Electronic Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Electrical and Electronic Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "cuet-ete",
        name: "Department of Electronics and Telecommunication Engineering",
        programs: [
          { degreeName: "B.Sc. in Electronics and Telecommunication Engineering", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "cuet-ce",
        name: "Department of Civil Engineering",
        programs: [
          { degreeName: "B.Sc. in Civil Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Civil Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "cuet-me",
        name: "Department of Mechanical Engineering",
        programs: [
          { degreeName: "B.Sc. in Mechanical Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Mechanical Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "cuet-pme",
        name: "Department of Petroleum and Mining Engineering",
        programs: [
          { degreeName: "B.Sc. in Petroleum and Mining Engineering", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "cuet-arch",
        name: "Department of Architecture",
        programs: [
          { degreeName: "Bachelor of Architecture (B.Arch)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "cuet-urp",
        name: "Department of Urban and Regional Planning",
        programs: [
          { degreeName: "Bachelor of Urban and Regional Planning (BURP)", academicLevel: "Undergraduate" }
        ]
      }
    ]
  },
  {
    id: "ju",
    name: "Jahangirnagar University",
    shortName: "JU",
    officialWebsite: "https://www.juniv.edu/",
    lastVerified: "2025-01",
    departments: [
      {
        id: "ju-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. (Hons.) in Computer Science and Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Computer Science and Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ju-iit",
        name: "Institute of Information Technology (IIT)",
        programs: [
          { degreeName: "B.Sc. in Information Technology", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Information Technology", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ju-phys",
        name: "Department of Physics",
        programs: [
          { degreeName: "B.Sc. (Hons.) in Physics", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Physics", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ju-chem",
        name: "Department of Chemistry",
        programs: [
          { degreeName: "B.Sc. (Hons.) in Chemistry", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Chemistry", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ju-econ",
        name: "Department of Economics",
        programs: [
          { degreeName: "BSS (Hons.) in Economics", academicLevel: "Undergraduate" },
          { degreeName: "MSS in Economics", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ju-pharm",
        name: "Department of Pharmacy",
        programs: [
          { degreeName: "Bachelor of Pharmacy (B.Pharm)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Pharmacy (M.Pharm)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ju-eng",
        name: "Department of English",
        programs: [
          { degreeName: "B.A. (Hons.) in English", academicLevel: "Undergraduate" },
          { degreeName: "M.A. in English", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ju-iba",
        name: "Institute of Business Administration (IBA-JU)",
        programs: [
          { degreeName: "Bachelor of Business Administration (BBA)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Business Administration (MBA)", academicLevel: "Postgraduate" }
        ]
      }
    ]
  },
  {
    id: "ru",
    name: "University of Rajshahi",
    shortName: "RU",
    officialWebsite: "https://www.ru.ac.bd/",
    lastVerified: "2025-01",
    departments: [
      {
        id: "ru-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. (Engg.) in Computer Science and Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Computer Science and Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ru-eee",
        name: "Department of Electrical and Electronic Engineering",
        programs: [
          { degreeName: "B.Sc. (Engg.) in Electrical and Electronic Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Electrical and Electronic Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ru-ice",
        name: "Department of Information and Communication Engineering",
        programs: [
          { degreeName: "B.Sc. in Information and Communication Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Information and Communication Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ru-law",
        name: "Department of Law",
        programs: [
          { degreeName: "LL.B. (Honours)", academicLevel: "Undergraduate" },
          { degreeName: "LL.M.", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ru-bba",
        name: "Faculty of Business Studies",
        programs: [
          { degreeName: "BBA in Finance", academicLevel: "Undergraduate" },
          { degreeName: "BBA in Accounting", academicLevel: "Undergraduate" },
          { degreeName: "MBA in Finance", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ru-pharm",
        name: "Department of Pharmacy",
        programs: [
          { degreeName: "Bachelor of Pharmacy (B.Pharm)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Pharmacy (M.Pharm)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "ru-eng",
        name: "Department of English",
        programs: [
          { degreeName: "B.A. (Hons.) in English", academicLevel: "Undergraduate" },
          { degreeName: "M.A. in English", academicLevel: "Postgraduate" }
        ]
      }
    ]
  },
  {
    id: "kuet",
    name: "Khulna University of Engineering & Technology",
    shortName: "KUET",
    officialWebsite: "https://www.kuet.ac.bd/",
    lastVerified: "2025-01",
    departments: [
      {
        id: "kuet-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. in Computer Science and Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Computer Science and Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "kuet-eee",
        name: "Department of Electrical and Electronic Engineering",
        programs: [
          { degreeName: "B.Sc. in Electrical and Electronic Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Electrical and Electronic Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "kuet-ece",
        name: "Department of Electronics and Communication Engineering",
        programs: [
          { degreeName: "B.Sc. in Electronics and Communication Engineering", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "kuet-ce",
        name: "Department of Civil Engineering",
        programs: [
          { degreeName: "B.Sc. in Civil Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Civil Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "kuet-me",
        name: "Department of Mechanical Engineering",
        programs: [
          { degreeName: "B.Sc. in Mechanical Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Mechanical Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "kuet-bme",
        name: "Department of Biomedical Engineering",
        programs: [
          { degreeName: "B.Sc. in Biomedical Engineering", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "kuet-ipe",
        name: "Department of Industrial Engineering and Management",
        programs: [
          { degreeName: "B.Sc. in Industrial and Production Engineering", academicLevel: "Undergraduate" }
        ]
      }
    ]
  },
  {
    id: "sust",
    name: "Shahjalal University of Science and Technology",
    shortName: "SUST",
    officialWebsite: "https://www.sust.edu/",
    lastVerified: "2025-01",
    departments: [
      {
        id: "sust-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. in Computer Science and Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Computer Science and Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "sust-eee",
        name: "Department of Electrical and Electronic Engineering",
        programs: [
          { degreeName: "B.Sc. in Electrical and Electronic Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Electrical and Electronic Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "sust-cee",
        name: "Department of Civil and Environmental Engineering",
        programs: [
          { degreeName: "B.Sc. in Civil and Environmental Engineering", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "sust-swe",
        name: "Department of Software Engineering",
        programs: [
          { degreeName: "B.Sc. in Software Engineering", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Software Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "sust-arch",
        name: "Department of Architecture",
        programs: [
          { degreeName: "Bachelor of Architecture (B.Arch)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "sust-bba",
        name: "Department of Business Administration",
        programs: [
          { degreeName: "Bachelor of Business Administration (BBA)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Business Administration (MBA)", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "sust-econ",
        name: "Department of Economics",
        programs: [
          { degreeName: "BSS in Economics", academicLevel: "Undergraduate" },
          { degreeName: "MSS in Economics", academicLevel: "Postgraduate" }
        ]
      }
    ]
  },
  {
    id: "uiu",
    name: "United International University",
    shortName: "UIU",
    officialWebsite: "https://www.uiu.ac.bd/",
    lastVerified: "2025-01",
    departments: [
      {
        id: "uiu-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. in Computer Science and Engineering (CSE)", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Data Science", academicLevel: "Undergraduate" },
          { degreeName: "M.Sc. in Computer Science and Engineering", academicLevel: "Postgraduate" }
        ]
      },
      {
        id: "uiu-eee",
        name: "Department of Electrical and Electronic Engineering",
        programs: [
          { degreeName: "B.Sc. in Electrical and Electronic Engineering (EEE)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "uiu-ce",
        name: "Department of Civil Engineering",
        programs: [
          { degreeName: "B.Sc. in Civil Engineering", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "uiu-sob",
        name: "School of Business and Economics",
        programs: [
          { degreeName: "Bachelor of Business Administration (BBA)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Business Administration (MBA)", academicLevel: "Postgraduate" },
          { degreeName: "B.S. in Economics", academicLevel: "Undergraduate" }
        ]
      }
    ]
  },
  {
    id: "aust",
    name: "Ahsanullah University of Science and Technology",
    shortName: "AUST",
    officialWebsite: "https://www.aust.edu/",
    lastVerified: "2025-01",
    departments: [
      {
        id: "aust-cse",
        name: "Department of Computer Science and Engineering",
        programs: [
          { degreeName: "B.Sc. in Computer Science and Engineering (CSE)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "aust-eee",
        name: "Department of Electrical and Electronic Engineering",
        programs: [
          { degreeName: "B.Sc. in Electrical and Electronic Engineering (EEE)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "aust-ce",
        name: "Department of Civil Engineering",
        programs: [
          { degreeName: "B.Sc. in Civil Engineering", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "aust-me",
        name: "Department of Mechanical and Production Engineering",
        programs: [
          { degreeName: "B.Sc. in Mechanical Engineering", academicLevel: "Undergraduate" },
          { degreeName: "B.Sc. in Industrial and Production Engineering (IPE)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "aust-te",
        name: "Department of Textile Engineering",
        programs: [
          { degreeName: "B.Sc. in Textile Engineering", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "aust-arch",
        name: "Department of Architecture",
        programs: [
          { degreeName: "Bachelor of Architecture (B.Arch)", academicLevel: "Undergraduate" }
        ]
      },
      {
        id: "aust-bba",
        name: "School of Business",
        programs: [
          { degreeName: "Bachelor of Business Administration (BBA)", academicLevel: "Undergraduate" },
          { degreeName: "Master of Business Administration (MBA)", academicLevel: "Postgraduate" }
        ]
      }
    ]
  }
];

// Universal export (works in Browser file://, HTTP, Service Worker, Node, and Bundlers)
if (typeof globalThis !== "undefined") {
  globalThis.UNIVERSITIES_DATA = UNIVERSITIES_DATA;
}
if (typeof window !== "undefined") {
  window.UNIVERSITIES_DATA = UNIVERSITIES_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = UNIVERSITIES_DATA;
}
