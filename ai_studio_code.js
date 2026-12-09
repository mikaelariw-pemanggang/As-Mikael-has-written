const SECTIONS = {
  "personal-profile": {
    label: "Chapter 01",
    title: "Personal Profile",
    leftHTML: `
      <p class="chapter-tag">Chapter 01 &bull; Personal Information</p>
      <h2>Personal Profile</h2>
      <div class="info-grid">
        <span class="info-label">Full Name</span>
        <span>Mikael Ari Wibisono</span>

        <span class="info-label">Place &amp; Date of Birth</span>
        <span>Waingapu, 2 March 1994</span>

        <span class="info-label">Gender</span>
        <span>Male</span>

        <span class="info-label">Address</span>
        <span>Jl. Wulung No. 370/B, Condong Catur, Depok, Yogyakarta, Indonesia</span>

        <span class="info-label">Telephone</span>
        <span>+62 274 558325 / +62 877 398 94605</span>

        <span class="info-label">Email</span>
        <span><a href="mailto:mikaelariw@gmail.com">mikaelariw@gmail.com</a></span>
      </div>
      <div class="motto-box">
        <strong>Professional Motto:</strong> "My friends and family are my strength, and I strive to be theirs."
      </div>
    `,
    rightHTML: `
      <p class="chapter-tag">Chapter 01 &bull; Overview</p>
      <h2>Professional Profile</h2>
      <p>
        A highly motivated and adaptable language professional with an academic background in English
        Literature and ongoing postgraduate studies in English Language Education at Sanata Dharma
        University. Possessing experience in professional translation, English language teaching,
        journalism, and institutional communication, I have developed strong competencies in linguistic
        analysis, cross-cultural communication, information management, and professional writing.
      </p>
      <p>
        My translation expertise encompasses English–Indonesian and Indonesian–English translation,
        with particular interest and experience in legal, academic, institutional, and general business
        documents. I am committed to delivering translations that maintain semantic accuracy,
        terminological consistency, contextual appropriateness, and stylistic clarity while preserving the
        intended meaning and communicative purpose of the source text.
      </p>
      <p>
        Through my professional engagement as an Associate Translator and freelance translator, I have
        strengthened my ability to work with specialized terminology, interpret complex textual structures,
        conduct contextual and terminological research, and produce translations that comply with
        professional communication standards. I also value confidentiality, accuracy, attention to detail,
        and adherence to deadlines as essential principles of professional translation.
      </p>
      <p>
        In addition to my translation background, my experience in education and journalism has
        equipped me with strong interpersonal, analytical, editorial, and communication skills. I am
        enthusiastic about collaborating with multidisciplinary teams, developing professional
        relationships, and continuously expanding my expertise in language services and intercultural
        communication.
      </p>
    `
  },

  "education": {
    label: "Chapter 02",
    title: "Education",
    leftHTML: `
      <p class="chapter-tag">Chapter 02 &bull; Higher &amp; Secondary Education</p>
      <h2>Education</h2>
      <div class="entry">
        <div class="entry-period">2025–Present</div>
        <div class="entry-title">Master's Program in English Language Education</div>
        <div class="entry-org">Sanata Dharma University, Yogyakarta</div>
      </div>
      <div class="entry">
        <div class="entry-period">2012–2016</div>
        <div class="entry-title">Bachelor's Degree in English Literature (Faculty of Letters)</div>
        <div class="entry-org">Sanata Dharma University, Yogyakarta</div>
        <p>GPA: 3.01</p>
      </div>
      <div class="entry">
        <div class="entry-period">2009–2012</div>
        <div class="entry-title">Social Sciences Program</div>
        <div class="entry-org">Pangudi Luhur Senior High School, Yogyakarta</div>
      </div>
    `,
    rightHTML: `
      <p class="chapter-tag">Chapter 02 &bull; Earlier Schooling</p>
      <h2>Foundational Education</h2>
      <div class="entry">
        <div class="entry-period">2007–2008</div>
        <div class="entry-title">Junior High School</div>
        <div class="entry-org">Maria Goretti Junior High School, Semarang</div>
      </div>
      <div class="entry">
        <div class="entry-period">2006–2007</div>
        <div class="entry-title">Junior High School</div>
        <div class="entry-org">Rajawali Junior High School, Makassar</div>
      </div>
      <div class="entry">
        <div class="entry-period">2004–2006</div>
        <div class="entry-title">Elementary School</div>
        <div class="entry-org">Hati Kudus Elementary School, Makassar</div>
      </div>
      <div class="entry">
        <div class="entry-period">2000–2004</div>
        <div class="entry-title">Elementary School</div>
        <div class="entry-org">Melania Elementary School, Jakarta</div>
      </div>
    `
  },

  "professional-expertise": {
    label: "Chapter 03",
    title: "Professional Expertise",
    leftHTML: `
      <p class="chapter-tag">Chapter 03 &bull; Translation &amp; Language Roles</p>
      <h2>Professional Experience</h2>
      <div class="entry">
        <div class="entry-period">2026–Present</div>
        <div class="entry-title">Associate Translator</div>
        <div class="entry-org">Makarim &amp; Taira | Counsellors at Law</div>
        <ul>
          <li>Perform English–Indonesian and Indonesian–English translation assignments involving legal and professional documentation.</li>
          <li>Assist in translating legal instruments, corporate documents, and other materials requiring precision in legal terminology and contextual interpretation.</li>
          <li>Conduct terminological research and cross-reference relevant legal provisions to ensure consistency and accuracy in translated documents.</li>
          <li>Maintain the integrity of the source text while adapting linguistic structures to meet the conventions of the target language and Indonesian legal communication.</li>
          <li>Apply meticulous proofreading and editing practices to improve grammatical accuracy, readability, and terminological consistency.</li>
          <li>Handle confidential legal and corporate information with professionalism and discretion.</li>
          <li>Coordinate translation assignments while maintaining attention to deadlines, document requirements, and professional standards.</li>
        </ul>
      </div>
      <div class="entry">
        <div class="entry-period">2018–Present</div>
        <div class="entry-title">Freelance Translator</div>
        <div class="entry-org">Credit Union Kalimantan</div>
        <ul>
          <li>Provide freelance translation services for institutional and organizational communication materials.</li>
          <li>Translate documents between English and Indonesian while maintaining the original message, tone, and intended meaning.</li>
          <li>Review and refine translated materials to improve linguistic accuracy, clarity, and consistency.</li>
          <li>Conduct contextual research to identify appropriate terminology and expressions for organizational and professional communication.</li>
        </ul>
      </div>
    `,
    rightHTML: `
      <p class="chapter-tag">Chapter 03 &bull; Education &amp; Journalism</p>
      <h2>Teaching &amp; Media Experience</h2>
      <div class="entry">
        <div class="entry-period">2017–2026</div>
        <div class="entry-title">English Language Teacher for Farming Communities</div>
        <div class="entry-org">Gunung Kidul, Yogyakarta</div>
        <ul>
          <li>Deliver English language instruction to members of farming communities, adapting teaching materials to learners' practical needs and educational backgrounds.</li>
          <li>Develop accessible learning activities to facilitate communicative competence and functional English proficiency.</li>
          <li>Apply learner-centered teaching approaches to encourage participation, confidence, and practical language application.</li>
          <li>Facilitate intercultural communication and support community-based educational development.</li>
        </ul>
      </div>
      <div class="entry">
        <div class="entry-period">2013–Present</div>
        <div class="entry-title">Private English Tutor</div>
        <ul>
          <li>Provide individualized English language instruction tailored to learners' proficiency levels, academic objectives, and learning needs.</li>
          <li>Develop instructional materials focusing on English grammar, vocabulary, reading comprehension, writing, and communication skills.</li>
          <li>Assess learners' progress and implement appropriate instructional strategies to strengthen language proficiency.</li>
          <li>Support learners in developing confidence and independence in English language learning.</li>
        </ul>
      </div>
      <div class="entry">
        <div class="entry-period">2012–2014</div>
        <div class="entry-title">Reporter</div>
        <div class="entry-org">Natas Media Group</div>
        <ul>
          <li>Conduct information gathering, interviews, and preliminary research for journalistic publications.</li>
          <li>Prepare, organize, and develop written reports while ensuring clarity, accuracy, and relevance.</li>
          <li>Apply editorial judgment and critical information assessment when processing information from various sources.</li>
          <li>Strengthen professional writing, interviewing, and communication competencies.</li>
        </ul>
      </div>
      <div class="entry">
        <div class="entry-period">2009–2011</div>
        <div class="entry-title">Reporter</div>
        <div class="entry-org">Majalah Pelita</div>
        <ul>
          <li>Gather information and develop written materials for publication.</li>
          <li>Conduct interviews and organize information into coherent and reader-oriented reports.</li>
          <li>Develop foundational competencies in research, information verification, written communication, and editorial practices.</li>
        </ul>
      </div>
    `
  },

  "translations-specialties": {
    label: "Chapter 04",
    title: "Translations Specialties",
    leftHTML: `
      <p class="chapter-tag">Chapter 04 &bull; Specializations (1–3)</p>
      <h2>Translation Specializations</h2>
      <h3>1. Bilingual Translation (English–Indonesian / Indonesian–English)</h3>
      <ul>
        <li>Translation of professional, institutional, academic, and general documents.</li>
        <li>Accurate transfer of meaning, tone, register, and communicative intent between source and target languages.</li>
        <li>Adaptation of linguistic expressions to accommodate cultural and contextual differences.</li>
        <li>Consistent application of appropriate grammatical structures and professional writing conventions.</li>
      </ul>

      <h3>2. Legal and Corporate Translation</h3>
      <ul>
        <li>Translation and interpretation of legal and corporate documentation.</li>
        <li>Familiarity with legal terminology, statutory provisions, and formal legal language.</li>
        <li>Terminological research and cross-referencing of relevant legal references.</li>
        <li>Attention to precision, consistency, confidentiality, and the preservation of legal meaning.</li>
        <li>Linguistic refinement of formal documents to ensure clarity and compliance with target-language conventions.</li>
      </ul>

      <h3>3. Academic and Scientific Translation</h3>
      <ul>
        <li>Translation of academic manuscripts, research-related documents, scholarly materials, and educational publications.</li>
        <li>Familiarity with academic discourse, research terminology, and formal scholarly writing conventions.</li>
        <li>Preservation of conceptual accuracy, theoretical terminology, and discipline-specific meanings.</li>
        <li>Academic proofreading, language editing, and refinement of translated scholarly texts.</li>
      </ul>
    `,
    rightHTML: `
      <p class="chapter-tag">Chapter 04 &bull; Specializations (4–5)</p>
      <h2>Quality Assurance &amp; Research</h2>
      <h3>4. Translation Quality Assurance and Editing</h3>
      <ul>
        <li>Bilingual proofreading and comparative review of source and target texts.</li>
        <li>Identification and correction of grammatical, lexical, syntactic, and semantic inconsistencies.</li>
        <li>Terminology management and consistency checking throughout translated documents.</li>
        <li>Assessment of contextual accuracy, readability, coherence, and stylistic appropriateness.</li>
        <li>Attention to detail and commitment to delivering polished translation outputs.</li>
      </ul>

      <h3>5. Linguistic and Contextual Research</h3>
      <ul>
        <li>Conducting terminology searches and identifying appropriate linguistic equivalents.</li>
        <li>Analyzing contextual meaning, specialized vocabulary, and textual conventions.</li>
        <li>Evaluating source materials to minimize ambiguity and potential translation inaccuracies.</li>
        <li>Applying linguistic knowledge and critical thinking to address complex translation challenges.</li>
      </ul>
    `
  },

  "core-expertise": {
    label: "Chapter 05",
    title: "Core Area of Expertise",
    leftHTML: `
      <p class="chapter-tag">Chapter 05 &bull; Competencies (1–3)</p>
      <h2>Core Areas of Expertise</h2>
      <h3>Information Gathering and Research</h3>
      <p>
        Demonstrates strong capabilities in collecting, organizing, evaluating, and synthesizing
        information from various sources. Experienced in conducting interviews, identifying relevant
        information, and performing contextual research to support accurate written communication and
        translation assignments.
      </p>

      <h3>Professional Communication and Public Speaking</h3>
      <p>
        Possesses effective verbal and written communication skills, with the ability to communicate ideas,
        present information, participate in professional discussions, and address audiences across
        different contexts.
      </p>

      <h3>Relationship and Stakeholder Management</h3>
      <p>
        Capable of establishing and maintaining constructive professional relationships with colleagues,
        clients, students, and institutional stakeholders. Values collaboration, professional integrity,
        mutual respect, and effective interpersonal communication.
      </p>
    `,
    rightHTML: `
      <p class="chapter-tag">Chapter 05 &bull; Competencies (4–6)</p>
      <h2>Core Areas of Expertise (Cont.)</h2>
      <h3>Linguistic Analysis and Writing</h3>
      <p>
        Demonstrates an understanding of English language structures, vocabulary, grammar, textual
        organization, and contextual meaning. Capable of producing, reviewing, and refining written
        materials for educational, academic, and professional purposes.
      </p>

      <h3>Teaching and Instructional Development</h3>
      <p>
        Experienced in designing learning activities, delivering English language instruction, adapting
        teaching materials, and facilitating learner-centered educational experiences.
      </p>

      <h3>Analytical and Problem-Solving Skills</h3>
      <p>
        Able to identify linguistic and contextual challenges, evaluate alternative solutions, conduct
        relevant research, and make informed decisions when handling translation and communication
        tasks.
      </p>
    `
  }
};

const SECTION_ORDER = Object.keys(SECTIONS);

const bookCover = document.getElementById("book-cover");
const bookOpen = document.getElementById("book-open");
const bookSpread = document.getElementById("book-spread");
const pageLeft = document.getElementById("page-left");
const pageRight = document.getElementById("page-right");
const chapterIndicator = document.getElementById("chapter-indicator");
const prevBtn = document.getElementById("prev-chapter");
const nextBtn = document.getElementById("next-chapter");
const backToCoverBtn = document.getElementById("back-to-cover");

let currentIndex = 0;

function openSection(sectionKey) {
  const index = SECTION_ORDER.indexOf(sectionKey);
  if (index === -1) return;

  currentIndex = index;
  const data = SECTIONS[sectionKey];

  bookCover.classList.remove("is-active");
  bookOpen.hidden = false;

  // Trigger subtle page-turn animation
  bookSpread.classList.remove("is-flipping");
  void bookSpread.offsetWidth;
  bookSpread.classList.add("is-flipping");

  pageLeft.innerHTML = data.leftHTML;
  pageRight.innerHTML = data.rightHTML;
  pageLeft.scrollTop = 0;
  pageRight.scrollTop = 0;

  chapterIndicator.textContent = `${data.label} of 05 — ${data.title}`;
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === SECTION_ORDER.length - 1;

  document.querySelectorAll(".pill-btn").forEach((pill) => {
    pill.classList.toggle("is-current", pill.dataset.section === sectionKey);
  });
}

function closeBook() {
  bookOpen.hidden = true;
  bookCover.classList.add("is-active");
}

document.querySelectorAll(".menu-btn, .pill-btn").forEach((btn) => {
  btn.addEventListener("click", () => openSection(btn.dataset.section));
});

backToCoverBtn.addEventListener("click", closeBook);

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    openSection(SECTION_ORDER[currentIndex - 1]);
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < SECTION_ORDER.length - 1) {
    openSection(SECTION_ORDER[currentIndex + 1]);
  }
});