/* ==========================================================
   VDC AI ASSISTANT — WayneTech / Batcomputer Chatbot
   Knowledge-base driven, no external API needed.
   Answers questions about Vincent Anthony P. Dela Cruz portfolio.
========================================================== */
(function () {
    'use strict';
    const KB = {
        name: { full: 'Vincent Anthony P. Dela Cruz', nickname: 'Vincent', initials: 'VDC' },
        role: 'IT Student & Aspiring Software Developer',
        school: 'Davao Del Sur State College',
        degree: 'Bachelor of Science in Information Technology',
        year: '3rd Year IT Student',
        location: 'Digos City, Davao del Sur, Philippines',
        email: 'vincentanthony.delacruz8@gmail.com',
        phone: '0939 966 9755',
        github: 'github.com/VincentCodeex',
        facebook: 'facebook.com/vincent.delacruz.89667',
        about: [
            'I am currently pursuing a Bachelor of Science in Information Technology at Davao Del Sur State College.',
            'My studies have given me solid foundational experience in object-oriented programming, database management, system architecture, and modern web technologies.',
            'Driven by curiosity and a desire to engineer practical solutions, I constantly expand my skill set through building software projects, practicing algorithm challenges, and exploring emerging computing paradigms such as blockchain and distributed access control.',
            'I have 2+ years studying IT, 4+ core projects, and 8+ technologies under my belt.'
        ],
        skills: {
            programming: ['PHP 8.4 (Laravel 11)', 'Java (OOP & Core)', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'SQL Scripting'],
            database: ['MySQL Database', 'Relational Schema Design', 'CRUD Operations', 'Data Normalization', 'Query Optimization'],
            web: ['Laravel Framework & Blade', 'React 18 & Single-Page Apps (SPA)', 'RESTful API Architecture', 'Tailwind CSS & AdminLTE', 'Modern UI/UX Principles'],
            tools: ['Laravel Herd & Nginx', 'Visual Studio Code', 'Git & GitHub', 'MySQL Workbench', 'Vite & Composer']
        },
        education: {
            degree: 'Bachelor of Science in Information Technology',
            school: 'Davao Del Sur State College',
            year: '3rd Year (2024 – Present)',
            seniorHigh: 'Senior High School — General Academic Strand (GAS), Ruparan National High School (2022 – 2024)',
            subjects: ['Programming Fundamentals', 'Object-Oriented Programming (Java)', 'Database Systems & MySQL', 'Web Development (HTML/CSS/JS)', 'Systems Analysis & Design', 'Information Management', 'Computer Networking & Security', 'Software Engineering']
        },
        experience: {
            role: 'Student Developer',
            where: 'Academic & Personal Projects',
            period: '2024 – Present',
            desc: 'Actively designing and building full-stack Laravel applications, single-page web platforms, and relational databases. Gained practical experience in full lifecycle software engineering—from requirement gathering and relational database design to user interface prototyping and testing. Developed applications in Laravel 11, PHP 8.4, React, MySQL, HTML5, CSS3, and JavaScript, focusing on code readability, modular architecture, and secure data handling.'
        },
        projects: [
            { id: '01', name: 'Church Attendance & Parish Management System', type: 'Laravel 11 / Biometrics / RBAC', url: 'https://church-attendance-system-jlfs.onrender.com/', github: 'https://github.com/VincentCodeex/church-attendance', tags: ['Laravel 11', 'PHP 8.4', 'MySQL', 'Tailwind CSS', 'Blade', 'Biometric Kiosk'], desc: 'A comprehensive Laravel parish portal and biometric attendance management system built for Our Lady of Fatima Parish with multi-tier RBAC, live Kiosk check-in, mass celebrations, and analytics.' },
            { id: '02', name: 'DSSC ASIS: Student Services & Clearance Portal', type: 'Full-Stack / Laravel + React SPA', url: 'http://labproject.test', tags: ['Laravel 11', 'React 18', 'TypeScript', 'MySQL', 'Tailwind CSS', 'Inertia/Vite'], desc: 'A modern full-stack student services and clearance management portal engineered for Davao del Sur State College with digital clearance workflows, document requests, and notifications.' },
            { id: '03', name: 'Clinical Laboratory Examination Management System', type: 'Healthcare IT / Laravel CRUD', url: 'http://_examination.test', tags: ['Laravel 11', 'PHP 8.4', 'AdminLTE 3', 'Bootstrap 4', 'MySQL', 'DataTables'], desc: 'A clinical laboratory examination records and user management system built with Laravel and AdminLTE featuring diagnostic test tracking, patient records, and analytical dashboard metrics.' },
            { id: '04', name: 'SADACO Credit Decision Support & Facilities System', type: 'Laravel / XGBoost + SHAP / Cooperative DSS', url: 'https://sadaco-credit-dss.onrender.com/', tags: ['Laravel', 'PHP', 'XGBoost + SHAP', 'Tailwind CSS', 'Vite', 'Decision Support'], desc: 'A cooperative credit decision support and agricultural facilities booking platform for San Agustin DAVSUR Agriculture Cooperative featuring membership processing, digital e-Passbooks, XGBoost + SHAP loan risk evaluation, and Pre- & Post-Harvest machinery booking.' }
        ],
        extracurricular: [
            'Mt. Apo Summit Trek: Reaching the highest elevation in the Philippines at 2,720 MASL (White Sand Peak, Lake Venado, Camp Gudi-Gudi).',
            'Outdoor Adventure: High-altitude canopy zipline and tandem canyon swing challenges fostering personal courage and trust.',
            'Ministry of Altar Servers: Liturgical service with the parish priest and brotherhood in black cassocks and surplice.',
            'Parish League Basketball Champions: Tournament victory and team camaraderie representing the youth ministry.',
            'Community & Youth Outreach: Handcrafted Christmas parol making, gift giving for local children, and sunset beach acoustic fellowship.'
        ],
        goals: 'My mission is to constantly expand my technical acumen in software engineering, database design, and information security by taking on ambitious real-world challenges and crafting impactful digital solutions. Build. Learn. Improve.'
    };

    function getResponse(input) {
        const q = input.toLowerCase().trim();
        if (/^(hi|hello|hey|good\s*(morning|afternoon|evening|day)|howdy|sup|yo)\b/.test(q))
            return "Greetings! I'm *VDC* — your WayneTech / Batcomputer AI assistant for Vincent Anthony P. Dela Cruz's portfolio. Ask me anything about his skills, projects, education, campus activities, or contact info!";
        if (/\b(what is vdc|who is vdc|vdc meaning|vdc stand)\b/.test(q))
            return "VDC stands for *Vincent Dela Cruz* — the initials of the portfolio owner. I'm the VDC WayneTech AI Assistant, here to answer any questions about his background!";
        if (/\b(who are you|what are you|your name|introduce yourself|about you)\b/.test(q))
            return "I'm *VDC*, the Batcomputer / WayneTech AI guide for Vincent Anthony P. Dela Cruz's portfolio. I know all about Vincent — his education, projects, skills, and contact info. What would you like to know?";
        if (/\b(who is vincent|about vincent|who is he|about him|tell me about|background|introduce)\b/.test(q))
            return "*Vincent Anthony P. Dela Cruz* is an IT Student & Aspiring Software Developer from Digos City, Davao del Sur, Philippines.\n\n" + KB.about.join("\n\n");
        if (/\bname\b/.test(q) && !/\b(project)\b/.test(q))
            return "His full name is *Vincent Anthony P. Dela Cruz*. He goes by Vincent, and his initials are VDC.";
        if (/\b(location|where|city|province|address|live|from)\b/.test(q))
            return "Vincent is based in *" + KB.location + "*.";
        if (/\b(educ|school|college|university|degree|study|course|subject|year|student|bsit|senior high|shs|strand|gas)\b/.test(q))
            return "**Education**\n\n**" + KB.education.degree + "**\n" + KB.education.school + "\n" + KB.education.year + "\n\n**Senior High School:** " + KB.education.seniorHigh + "\n\n**Relevant College Subjects:** " + KB.education.subjects.join(', ');
        if (/\b(experience|work|job|intern|student developer)\b/.test(q))
            return "*Experience**\n\n*" + KB.experience.role + "** @ " + KB.experience.where + " (" + KB.experience.period + ")\n\n" + KB.experience.desc;
        if (/\b(skill|tech|stack|know|language|profic|capab)\b/.test(q) && !/\b(project)\b/.test(q)) {
            const s = KB.skills;
            return "*Technical Skills**\n\n**Programming:* " + s.programming.join(', ') + "\n\n**Database:** " + s.database.join(', ') + "\n\n**Web Dev:** " + s.web.join(', ') + "\n\n**Tools:** " + s.tools.join(', ');
        }
        if (/\b(laravel|php|backend|fullstack|full-stack)\b/.test(q))
            return "Vincent specializes in **Laravel & PHP** development! His running systems include:\n1. **Church Attendance & Parish Management System** ([Open System](https://church-attendance-system-jlfs.onrender.com/))\n2. **DSSC ASIS Student Services & Clearance Portal** ([Open System](http://labproject.test))\n3. **Clinical Laboratory Examination Management System** ([Open System](http://_examination.test))\n4. **SADACO Credit Decision Support & Facilities System** ([Open System](https://sadaco-credit-dss.onrender.com/))\n\nClick any system to launch it directly in your browser!";
        if (/\b(sadaco|credit|xgboost|shap|cooperative|machinery|relod|passbook)\b/.test(q))
            return "**SADACO Credit Decision Support & Facilities System**\n\nBuilt for **San Agustin DAVSUR Agriculture Cooperative** (Digos City, Davao del Sur). Combines cooperative membership processing, digital e-Passbooks, explainable **XGBoost + SHAP** credit risk decision support (Agricultural, Microfinance & RELOD loans), and Pre- & Post-Harvest machinery booking (Bao-bao, Rice Mill, Thresher, Tiller, Sun-Drying Floor).\n\n🌐 **Launch Live System:** [sadaco-credit-dss.onrender.com](https://sadaco-credit-dss.onrender.com/)";
        if (/\b(church|attendance|face recognition|biometric|opencv|fatima)\b/.test(q))
            return "**Church Attendance & Parish Management System**\n\nBuilt with **Laravel 11, PHP 8.4, and MySQL** for Our Lady of Fatima Parish. Features multi-tier RBAC (Super Admin, Parish Admin, Staff, Parishioner), live Kiosk check-in mode, liturgical mass scheduling, and congregation analytics.\n\n🌐 **Launch Live System:** [church-attendance-system-jlfs.onrender.com](https://church-attendance-system-jlfs.onrender.com/)\n💻 **GitHub Repository:** [VincentCodeex/church-attendance](https://github.com/VincentCodeex/church-attendance)";
        if (/\b(dssc|asis|student services|clearance|labproject)\b/.test(q))
            return "**DSSC ASIS: Student Services & Clearance Portal**\n\nA full-stack **Laravel 11 + React 18 (TypeScript)** single-page application built for Davao del Sur State College. Features digital student clearance workflows across departments, online document requests, and administrative approval consoles.\n\n🌐 **Launch Live System:** [labproject.test](http://labproject.test)";
        if (/\b(exam|laboratory|clinical|diagnostic|blood|urinalysis)\b/.test(q))
            return "**Clinical Laboratory Examination Management System**\n\nA **Laravel 11 + AdminLTE** healthcare diagnostic system featuring full CRUD for laboratory tests (CBC, Urinalysis, Blood Chemistry), role-restricted user administration, and interactive analytics.\n\n🌐 **Launch Live System:** [_examination.test](http://_examination.test)";
        if (/\b(java|oop)\b/.test(q))
            return "Vincent is proficient in *Java (OOP & Core)*, including data structures, exception handling, and GUI development (NetBeans IDE). He has built desktop applications with Java + MySQL.";
        if (/\b(web|html|css|javascript|js|frontend|responsive)\b/.test(q))
            return "Vincent builds *responsive web applications* using HTML5, CSS3, and JavaScript (ES6+). He is skilled in CSS Grid, Flexbox, DOM manipulation, and modern UI/UX design principles — as seen in this Batman-themed portfolio!";
        if (/\b(database|mysql|sql|db)\b/.test(q))
            return "Vincent is experienced in *MySQL database design*, including relational schema design, normalization, CRUD operations, stored procedures, indexing, and query optimization.";
        if (/\b(project|built|build|made|creat|develop|system)\b/.test(q))
            return "*Selected IT Projects**\n\n" + KB.projects.map(p => "*" + p.id + ". " + p.name + "** (" + p.type + ")\n" + p.desc).join('\n\n');
        for (const p of KB.projects) {
            const words = p.name.toLowerCase().split(' ');
            if (words.some(w => w.length > 4 && q.includes(w)))
                return "*" + p.name + "* (" + p.type + ")\nTags: " + p.tags.join(', ') + "\n\n" + p.desc;
        }
        if (/\b(extracurricular|apo|mountain|summit|trek|hike|zipline|adventure|basketball|altar|server|outreach|fellowship|venado)\b/.test(q))
            return "**Extracurricular & Outdoor Expeditions**\n\nVincent is an active mountaineer, youth leader, and team athlete:\n- *Mt. Apo Summit Expedition*: Reached the highest peak in the Philippines (2,720 MASL) via White Sand Peak, Lake Venado, and Camp Gudi-Gudi.\n- *High-Adrenaline Challenges*: High-speed canopy zipline flight and canyon tandem giant swing.\n- *Parish Basketball Champions*: Crowned champions in the parish youth league with fellow altar servers.\n- *Ministry of Altar Servers*: Reverent liturgical service alongside the parish priest and youth brotherhood.\n- *Community Outreach & Fellowship*: Christmas gift giving, parol lantern crafting, and sunset beach acoustic sessions.";
        if (/\b(gallery|activity|event|campus|defense|paper works|coding)\b/.test(q))
            return "**Campus Life & Activities**\n\nVincent has engaged in:\n- *Collaborative Coding*: Brainstorming and developing software with peers.\n- *System Defense Presentation*: Demonstrating workflows before faculty panelists.\n- *System Paper Works*: Formulating architecture diagrams and technical documentation.";
        if (/\b(award|cert|honor|credential|certificate)\b/.test(q))
            return "Vincent focuses his developer portfolio directly on his *software engineering projects*, *technical skills*, and *practical systems architecture*. Check out the Projects and Skills sections!";
        if (/\b(contact|email|phone|reach|message|call|facebook|github|social)\b/.test(q))
            return "**Contact Vincent Dela Cruz**\n\nEmail: " + KB.email + "\nPhone: " + KB.phone + "\nGitHub: " + KB.github + "\nFacebook: " + KB.facebook + "\nLocation: " + KB.location;
        if (/\b(goal|mission|philosophy|dream|aspir|plan|future)\b/.test(q))
            return "**Vincent's Core Philosophy**\n\n\"" + KB.goals + "\"";
        if (/\b(stat|how many|number of|count)\b/.test(q))
            return "Quick stats:\n- *2+ years* studying IT\n- *4+ flagship IT systems* built\n- *8+ technologies* mastered\n- *BSIT 3rd Year* at Davao Del Sur State College";
        const suggestions = ["his education", "his projects", "his skills", "campus activities", "contact info"];
        const pick = suggestions[Math.floor(Math.random() * suggestions.length)];
        return "I'm not sure about that — but I know everything about Vincent's portfolio! Try asking about " + pick + ", or anything else you're curious about.";
    }

    const CHIPS = [
        { label: 'Who is Vincent?', q: 'Who is Vincent?' },
        { label: 'Projects', q: 'What projects has he built?' },
        { label: 'Skills', q: 'What are his technical skills?' },
        { label: 'Education', q: 'What is his education?' },
        { label: 'Philosophy', q: 'What is his core philosophy?' },
        { label: 'Gallery', q: 'Tell me about his campus activities and presentations.' },
        { label: 'Contact', q: 'How can I contact him?' }
    ];

    function buildChatbot() {
        const AVATAR = 'image/vvv.png';

        const style = document.createElement('style');
        style.id = 'vdc-ai-style';
        style.textContent = `
#hga-fab{position:fixed;bottom:28px;right:28px;z-index:9000;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0b0e14,#171b26);border:2px solid #ffd700;border-radius:50%;width:56px;height:56px;padding:0;box-shadow:0 0 20px rgba(255,215,0,.45),0 8px 30px rgba(0,0,0,.7);cursor:pointer;transition:box-shadow .3s ease,transform .3s cubic-bezier(.34,1.56,.64,1);user-select:none;font-family:inherit;position:fixed;}
#hga-fab:hover{transform:scale(1.1);box-shadow:0 0 32px rgba(255,215,0,.8),0 8px 30px rgba(0,0,0,.8);}
.hga-fab-avatar{width:48px;height:48px;border-radius:50%;object-fit:cover;flex-shrink:0;display:block;}
.hga-fab-dot{position:absolute;bottom:3px;right:3px;width:11px;height:11px;border-radius:50%;background:#ffd700;border:2px solid #06080c;box-shadow:0 0 8px #ffd700;animation:hgaFabPulse 1.8s ease-in-out infinite;pointer-events:none;}
@keyframes hgaFabPulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.5;transform:scale(.8);}}
#hga-chat{position:fixed;bottom:90px;right:28px;z-index:9001;width:360px;max-width:calc(100vw - 32px);height:520px;max-height:calc(100vh - 120px);display:flex;flex-direction:column;background:var(--bg-card,#0b0e14);border:1px solid rgba(255,215,0,.35);border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,.85),0 0 40px rgba(255,215,0,.15);overflow:hidden;transform:scale(.92) translateY(20px);opacity:0;pointer-events:none;transition:transform .35s cubic-bezier(.16,1,.3,1),opacity .3s ease;}
#hga-chat.open{transform:scale(1) translateY(0);opacity:1;pointer-events:all;}
.hga-hdr{display:flex;align-items:center;gap:12px;padding:14px 16px;background:linear-gradient(135deg,rgba(255,215,0,.14),rgba(255,215,0,.04));border-bottom:1px solid rgba(255,215,0,.25);flex-shrink:0;}
.hga-hdr-avatar{width:40px;height:40px;border-radius:50%;object-fit:cover;border:2px solid #ffd700;box-shadow:0 0 12px rgba(255,215,0,.5);}
.hga-hdr-name{font-size:.86rem;font-weight:800;color:#ffd700;letter-spacing:1px;margin-bottom:2px;}
.hga-hdr-status{font-size:.68rem;color:var(--text-muted,#94a3b8);display:flex;align-items:center;gap:5px;}
.hga-hdr-status::before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:#ffd700;box-shadow:0 0 6px #ffd700;flex-shrink:0;}
.hga-x{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:var(--text-muted,#94a3b8);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:.9rem;transition:all .2s ease;margin-left:auto;flex-shrink:0;}
.hga-x:hover{background:rgba(255,50,50,.15);border-color:rgba(255,50,50,.4);color:#ff5555;}
.hga-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth;}
.hga-msgs::-webkit-scrollbar{width:4px;}
.hga-msgs::-webkit-scrollbar-thumb{background:rgba(255,215,0,.25);border-radius:4px;}
.hga-row{display:flex;gap:8px;align-items:flex-end;animation:hgaMsgIn .3s ease both;}
@keyframes hgaMsgIn{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
.hga-row.user{flex-direction:row-reverse;}
.hga-row-avatar{width:26px;height:26px;border-radius:50%;object-fit:cover;border:1.5px solid rgba(255,215,0,.6);flex-shrink:0;}
.hga-bub{max-width:82%;padding:9px 13px;border-radius:16px;font-size:.81rem;line-height:1.55;word-break:break-word;}
.hga-row.bot .hga-bub{background:rgba(255,215,0,.08);border:1px solid rgba(255,215,0,.2);color:var(--text-primary,#f8fafc);border-bottom-left-radius:4px;}
.hga-row.user .hga-bub{background:rgba(255,215,0,.16);border:1px solid rgba(255,215,0,.35);color:var(--text-primary,#f8fafc);border-bottom-right-radius:4px;}
.hga-bub strong{color:#ffd700;font-weight:700;}
.hga-typing-bub{display:flex;gap:4px;padding:10px 14px;background:rgba(255,215,0,.08);border:1px solid rgba(255,215,0,.2);border-radius:16px;border-bottom-left-radius:4px;width:fit-content;}
.hga-typing-bub span{width:6px;height:6px;border-radius:50%;background:#ffd700;animation:hgaTyp 1.2s ease-in-out infinite;}
.hga-typing-bub span:nth-child(2){animation-delay:.2s;}
.hga-typing-bub span:nth-child(3){animation-delay:.4s;}
@keyframes hgaTyp{0%,100%{transform:translateY(0);opacity:.4;}50%{transform:translateY(-5px);opacity:1;}}
.hga-chips{display:flex;flex-wrap:wrap;gap:5px;padding:8px 14px;border-top:1px solid rgba(255,215,0,.15);flex-shrink:0;}
.hga-chip{font-size:.69rem;padding:4px 10px;border-radius:50px;background:rgba(255,215,0,.08);border:1px solid rgba(255,215,0,.28);color:#ffd700;cursor:pointer;white-space:nowrap;transition:all .2s ease;font-family:inherit;}
.hga-chip:hover{background:rgba(255,215,0,.22);box-shadow:0 0 10px rgba(255,215,0,.4);}
.hga-input-row{display:flex;gap:8px;padding:10px 12px;border-top:1px solid rgba(255,215,0,.18);flex-shrink:0;}
.hga-inp{flex:1;background:#06080c;border:1px solid rgba(255,215,0,.28);border-radius:50px;padding:8px 15px;color:var(--text-primary,#f8fafc);font-size:.81rem;outline:none;font-family:inherit;transition:border-color .2s ease;}
.hga-inp:focus{border-color:#ffd700;box-shadow:0 0 10px rgba(255,215,0,.3);}
.hga-inp::placeholder{color:rgba(248,250,252,.35);}
.hga-send-btn{width:34px;height:34px;border-radius:50%;background:#ffd700;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#06080c;transition:all .2s ease;flex-shrink:0;}
.hga-send-btn:hover{background:#ffae00;transform:scale(1.08);}
.hga-send-btn svg{width:13px;height:13px;}
[data-theme="light"] #hga-chat{background:#ffffff;border-color:rgba(217,119,6,.35);box-shadow:0 20px 50px rgba(15,23,42,.12),0 0 25px rgba(217,119,6,.15);}
[data-theme="light"] .hga-hdr{background:linear-gradient(135deg,rgba(217,119,6,.1),rgba(217,119,6,.03));border-bottom-color:rgba(217,119,6,.22);}
[data-theme="light"] .hga-hdr-name,[data-theme="light"] .hga-chip,.hga-bub strong{color:#d97706;}
[data-theme="light"] .hga-bub strong{color:#b45309;}
[data-theme="light"] .hga-row.bot .hga-bub{background:rgba(217,119,6,.07);border-color:rgba(217,119,6,.2);color:#0f172a;}
[data-theme="light"] .hga-row.user .hga-bub{background:rgba(217,119,6,.14);border-color:rgba(217,119,6,.3);color:#0f172a;}
[data-theme="light"] .hga-inp{background:#f8fafc;border-color:rgba(217,119,6,.3);color:#0f172a;}
[data-theme="light"] .hga-inp::placeholder{color:rgba(15,23,42,.35);}
[data-theme="light"] #hga-fab{background:linear-gradient(135deg,#fffbf0,#fef3c7);border-color:#d97706;box-shadow:0 0 16px rgba(217,119,6,.35);}
[data-theme="light"] .hga-fab-dot{background:#d97706;border-color:#fffbf0;box-shadow:0 0 6px #d97706;}
[data-theme="light"] .hga-send-btn{background:#d97706;color:#ffffff;}
[data-theme="light"] .hga-send-btn:hover{background:#b45309;}
[data-theme="light"] .hga-typing-bub span{background:#d97706;}
[data-theme="light"] .hga-hdr-status::before{background:#d97706;box-shadow:0 0 6px #d97706;}
@media(max-width:480px){#hga-chat{width:calc(100vw - 24px);right:12px;bottom:80px;}#hga-fab{right:12px;bottom:14px;}}
        `;
        document.head.appendChild(style);

        // FAB
        const fab = document.createElement('button');
        fab.id = 'hga-fab';
        fab.setAttribute('aria-label', 'Open WayneTech AI Assistant');
        fab.innerHTML = '<img src="' + AVATAR + '" class="hga-fab-avatar" alt="VDC"><span class="hga-fab-dot"></span>';

        // Window
        const win = document.createElement('div');
        win.id = 'hga-chat';
        win.setAttribute('role', 'dialog');
        win.innerHTML = `
<div class="hga-hdr">
  <img src="${AVATAR}" class="hga-hdr-avatar" alt="VDC">
  <div><div class="hga-hdr-name">WAYNETECH // VDC AI</div><div class="hga-hdr-status">Batcomputer Protocol Online</div></div>
  <button class="hga-x" aria-label="Close">✕</button>
</div>
<div class="hga-msgs" id="hga-msgs"></div>
<div class="hga-chips" id="hga-chips"></div>
<div class="hga-input-row">
  <input class="hga-inp" id="hga-inp" type="text" placeholder="Ask Batcomputer about Vincent…" autocomplete="off" maxlength="200">
  <button class="hga-send-btn" id="hga-snd" aria-label="Send">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
  </button>
</div>`;

        document.body.append(fab, win);

        const msgsEl = win.querySelector('#hga-msgs');
        const inpEl = win.querySelector('#hga-inp');
        const sndBtn = win.querySelector('#hga-snd');
        const chipsEl = win.querySelector('#hga-chips');
        const closeEl = win.querySelector('.hga-x');
        let isOpen = false;

        function fmt(t) { return t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>'); }

        function addMsg(text, role) {
            const row = document.createElement('div');
            row.className = 'hga-row ' + role;
            const av = document.createElement('img');
            av.className = 'hga-row-avatar'; av.src = AVATAR; av.alt = 'VDC';
            const bub = document.createElement('div');
            bub.className = 'hga-bub'; bub.innerHTML = fmt(text);
            role === 'bot' ? row.append(av, bub) : row.append(bub, av);
            msgsEl.appendChild(row);
            msgsEl.scrollTop = msgsEl.scrollHeight;
        }

        function showTyping() {
            const row = document.createElement('div');
            row.className = 'hga-row bot'; row.id = 'hga-typ';
            const av = document.createElement('img');
            av.className = 'hga-row-avatar'; av.src = AVATAR; av.alt = 'VDC';
            const t = document.createElement('div');
            t.className = 'hga-typing-bub'; t.innerHTML = '<span></span><span></span><span></span>';
            row.append(av, t); msgsEl.appendChild(row);
            msgsEl.scrollTop = msgsEl.scrollHeight;
        }
        function killTyping() { const el = document.getElementById('hga-typ'); if (el) el.remove(); }

        function send(text) {
            if (!text.trim()) return;
            addMsg(text, 'user'); inpEl.value = '';
            showTyping();
            setTimeout(() => { killTyping(); addMsg(getResponse(text), 'bot'); }, 650 + Math.random() * 400);
        }

        CHIPS.forEach(c => {
            const btn = document.createElement('button');
            btn.className = 'hga-chip'; btn.textContent = c.label;
            btn.onclick = () => { send(c.q); btn.remove(); };
            chipsEl.appendChild(btn);
        });

        fab.onclick = () => {
            isOpen = !isOpen; win.classList.toggle('open', isOpen);
            if (isOpen && !msgsEl.children.length) setTimeout(() => addMsg("Greetings! I'm *VDC*, your WayneTech / Batcomputer guide for Vincent Anthony P. Dela Cruz's portfolio. Ask me about his education, software projects, skills, or how to contact him!", 'bot'), 200);
            if (isOpen) inpEl.focus();
        };
        closeEl.onclick = () => { isOpen = false; win.classList.remove('open'); };
        sndBtn.onclick = () => send(inpEl.value);
        inpEl.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); send(inpEl.value); } });
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen) { isOpen = false; win.classList.remove('open'); } });
    }

    /* =========================================================
       PROJECT DETAILS MODAL CONTROLLER
    ========================================================= */
    const PROJECT_DETAILS = {
        'church-attendance': {
            id: '01',
            title: 'Church Attendance & Parish Management System',
            category: 'LARAVEL / BIOMETRICS / ROLE-BASED ACCESS CONTROL',
            img: 'image/project-church-attendance-login.jpg',
            url: 'https://church-attendance-system-jlfs.onrender.com/',
            github: 'https://github.com/VincentCodeex/church-attendance',
            desc: 'A comprehensive Laravel 11 web portal and biometric attendance management system engineered for Our Lady of Fatima Parish. Features multi-tier role-based access control (Super Admin, Parish Admin, Staff, Parishioner), live Kiosk check-in mode, Mass celebration scheduling, member roster management, absence excuse filings, and real-time congregation analytics.',
            features: [
                'Multi-tier Role-Based Access Control (Super Admin, Parish Administrator, Sanctuary Staff, and Parishioner portals)',
                'Automated biometric / facial attendance stream & high-speed Kiosk check-in with duplicate prevention',
                'Liturgical Mass scheduling, active celebration roster management, and coordinator assignments',
                'Comprehensive attendance audit logging, absence excuse review workflow, and exportable congregation analytics'
            ],
            tags: ['Laravel 11', 'PHP 8.4', 'MySQL', 'Tailwind CSS', 'Blade Templates', 'Biometric Kiosk', 'RBAC Security']
        },
        'dssc-asis': {
            id: '02',
            title: 'DSSC ASIS: Student Services & Clearance Portal',
            category: 'FULL-STACK SPA / LARAVEL + REACT / ACADEMIC IT',
            img: 'image/project-dssc-portal-login.jpg',
            url: 'http://labproject.test',
            github: null,
            desc: 'A modern, responsive full-stack student services and clearance management portal engineered for Davao del Sur State College (DSSC). Built with a decoupled architecture leveraging Laravel for high-performance REST APIs and React with TypeScript for a lightning-fast single-page application dashboard.',
            features: [
                'Digital college student clearance workflow across Registrar, Library, Student Affairs, and Dean offices',
                'Online document and academic service request filing with real-time progress tracking and reference codes',
                'Administrative control center for approving, rejecting, or requesting additional information on clearance items',
                'Real-time student notifications and account profile settings with multi-role authentication'
            ],
            tags: ['Laravel 11', 'React 18', 'TypeScript', 'MySQL', 'Tailwind CSS', 'Inertia / Vite', 'REST APIs']
        },
        'lab-examination': {
            id: '03',
            title: 'Clinical Laboratory Examination Management System',
            category: 'HEALTHCARE IT / LARAVEL / CLINICAL RECORDS',
            img: 'image/project-laboratory-system-login.png',
            url: 'http://_examination.test',
            github: null,
            desc: 'A robust clinical laboratory examination records and user management system built with Laravel 11 and AdminLTE. Designed to streamline medical diagnostics processing, patient laboratory test tracking, diagnostic report generation, and administrative user management with strict data integrity.',
            features: [
                'Full lifecycle CRUD operations for diagnostic examinations (CBC, Urinalysis, Blood Chemistry, and Lipid Panel)',
                'Secure authentication system with role-based dashboard access for Administrators and Laboratory Staff',
                'Interactive dashboard analytics tracking total patient volume, pending examinations, and completed diagnostic records',
                'Advanced DataTables filtering, rapid specimen search, and administrative user account management'
            ],
            tags: ['Laravel 11', 'PHP 8.4', 'AdminLTE 3', 'Bootstrap 4', 'MySQL', 'DataTables', 'Session Auth']
        },
        'sadaco-credit-dss': {
            id: '04',
            title: 'SADACO Credit Decision Support & Facilities System',
            category: 'COOPERATIVE DSS / LARAVEL + XGBOOST & SHAP',
            img: 'image/project-sadaco-dss.jpg',
            url: 'https://sadaco-credit-dss.onrender.com/',
            github: null,
            desc: 'A cooperative credit decision support and agricultural facilities booking platform built for San Agustin DAVSUR Agriculture Cooperative (Digos City, Davao del Sur). Features membership processing, digital e-Passbooks, explainable XGBoost + SHAP credit risk decision support, and Pre- & Post-Harvest machinery booking.',
            features: [
                'Explainable XGBoost + SHAP credit risk decision support for Agricultural Loan, Microfinance Loan, and RELOD programs (with final Admin decision)',
                'Cooperative membership processing workflows, Sign In portal, Non-Member registration, and digital e-Passbooks',
                'Pre- & Post-Harvest facilities booking for verified Members and approved Non-Members (Bao-bao, Rice Mill, Thresher, Tiller, and Traditional Sun-Drying Floor)',
                'Transparent member vs. non-member tariff display, loan limits, diminishing interest rates, and term calculators'
            ],
            tags: ['Laravel', 'PHP', 'XGBoost', 'SHAP', 'Tailwind CSS', 'Vite', 'Decision Support']
        }
    };

    function initProjectModal() {
        const modal = document.getElementById('project-modal');
        if (!modal) return;
        const backdrop = document.getElementById('modal-backdrop');
        const closeBtn = document.getElementById('modal-close-btn');
        const imgEl = document.getElementById('modal-project-img');
        const badgeEl = document.getElementById('modal-project-badge');
        const idEl = document.getElementById('modal-project-id');
        const titleEl = document.getElementById('modal-project-title');
        const descEl = document.getElementById('modal-project-desc');
        const featuresEl = document.getElementById('modal-project-features');
        const techEl = document.getElementById('modal-project-tech');
        const launchBtn = document.getElementById('modal-project-launch');
        const githubBtn = document.getElementById('modal-project-github');

        function openModal(projectId) {
            const data = PROJECT_DETAILS[projectId];
            if (!data) return;

            if (imgEl) {
                imgEl.src = data.img;
                imgEl.alt = data.title;
            }
            if (badgeEl) badgeEl.textContent = data.category;
            if (idEl) idEl.textContent = data.id;
            if (titleEl) titleEl.textContent = data.title;
            if (descEl) descEl.textContent = data.desc;

            if (featuresEl) {
                featuresEl.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');
            }

            if (techEl) {
                techEl.innerHTML = data.tags.map(t => `<span>${t}</span>`).join('');
            }

            if (launchBtn) {
                launchBtn.href = data.url || '#';
                launchBtn.setAttribute('title', 'Launch ' + data.title + ' in new tab');
            }

            if (githubBtn) {
                if (data.github) {
                    githubBtn.href = data.github;
                    githubBtn.style.display = 'inline-flex';
                } else {
                    githubBtn.style.display = 'none';
                }
            }

            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }

        document.querySelectorAll('.btn-view-project').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const pid = btn.getAttribute('data-project');
                openModal(pid);
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (backdrop) backdrop.addEventListener('click', closeModal);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('open')) {
                closeModal();
            }
        });
    }

    /* =========================================================
       CAMPUS LIFE GALLERY PHOTO SLIDERS CONTROLLER
    ========================================================= */
    function initGallerySliders() {
        const sliderBoxes = document.querySelectorAll('.gallery-slider-box');
        sliderBoxes.forEach((sliderBox, boxIdx) => {
            if (sliderBox.dataset.sliderInitialized) return;
            const slides = sliderBox.querySelectorAll('.gallery-slide');
            const dots = sliderBox.querySelectorAll('.gallery-slider-dot');
            if (slides.length <= 1) return;
            sliderBox.dataset.sliderInitialized = 'true';

            let currentIndex = 0;
            let autoSlideInterval;

            function setSlide(idx) {
                currentIndex = (idx + slides.length) % slides.length;
                slides.forEach((slide, i) => {
                    slide.classList.toggle('active', i === currentIndex);
                });
                dots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === currentIndex);
                });
            }

            dots.forEach((dot, i) => {
                dot.addEventListener('click', (e) => {
                    e.stopPropagation();
                    setSlide(i);
                    resetInterval();
                });
            });

            function startInterval() {
                const delay = 4500 + (boxIdx * 1200);
                autoSlideInterval = setInterval(() => {
                    setSlide(currentIndex + 1);
                }, delay);
            }

            function resetInterval() {
                clearInterval(autoSlideInterval);
                startInterval();
            }

            sliderBox.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
            sliderBox.addEventListener('mouseleave', () => startInterval());

            startInterval();
        });
    }

    /* =========================================================
       EXTRACURRICULAR CAROUSEL LIGHTBOX MODAL WITH VIDEO & SLIDESHOW
    ========================================================= */
    let activeCarouselCards = [];
    let currentModalIndex = 0;

    function initExtracurricularModal() {
        const modal = document.getElementById('extracurricular-modal');
        if (!modal) return;

        const backdrop = document.getElementById('extra-modal-backdrop');
        const closeBtn = document.getElementById('extra-modal-close');
        const prevBtn = document.getElementById('extra-modal-prev');
        const nextBtn = document.getElementById('extra-modal-next');
        const mediaContainer = document.getElementById('extra-modal-media-content');
        const modalBadge = document.getElementById('extra-modal-badge');
        const modalTitle = document.getElementById('extra-modal-title');
        const modalMeta = document.getElementById('extra-modal-meta');
        const modalDesc = document.getElementById('extra-modal-desc');

        function updateModalContent(card) {
            if (!card) return;
            const img = card.getAttribute('data-img');
            const mediaType = card.getAttribute('data-media-type') || 'image';
            const badge = card.getAttribute('data-badge');
            const title = card.getAttribute('data-title');
            const caption = card.getAttribute('data-caption');
            const desc = card.getAttribute('data-desc');

            if (mediaContainer) {
                if (mediaType === 'video') {
                    mediaContainer.innerHTML = `<video src="${img}" controls autoplay playsinline style="width:100%;height:100%;object-fit:contain;background:#000;border-radius:12px;"></video>`;
                } else {
                    mediaContainer.innerHTML = `<img src="${img}" alt="${(title || '').replace(/&bull;/g, '•')}" class="project-modal-img" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">`;
                }
            }

            if (modalBadge) modalBadge.textContent = badge || '';
            if (modalTitle) modalTitle.innerHTML = title || '';
            if (modalMeta) {
                if (caption && caption !== title) {
                    modalMeta.textContent = caption;
                    modalMeta.style.display = 'block';
                } else {
                    modalMeta.style.display = 'none';
                }
            }
            if (modalDesc) modalDesc.textContent = desc || '';
        }

        function openModal(card) {
            activeCarouselCards = Array.from(document.querySelectorAll('.carousel-card, .education-gallery-thumb'));
            currentModalIndex = activeCarouselCards.indexOf(card);
            if (currentModalIndex === -1) currentModalIndex = 0;

            updateModalContent(card);

            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (mediaContainer) {
                const vid = mediaContainer.querySelector('video');
                if (vid) {
                    vid.pause();
                    vid.src = '';
                }
                mediaContainer.innerHTML = '<img id="extra-modal-img" src="" alt="Extracurricular Activity" class="project-modal-img">';
            }
        }

        function showNext() {
            if (activeCarouselCards.length === 0) return;
            currentModalIndex = (currentModalIndex + 1) % activeCarouselCards.length;
            updateModalContent(activeCarouselCards[currentModalIndex]);
        }

        function showPrev() {
            if (activeCarouselCards.length === 0) return;
            currentModalIndex = (currentModalIndex - 1 + activeCarouselCards.length) % activeCarouselCards.length;
            updateModalContent(activeCarouselCards[currentModalIndex]);
        }

        window.openExtracurricularModalWithCard = openModal;

        document.querySelectorAll('.carousel-card').forEach(card => {
            card.addEventListener('click', () => openModal(card));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(card);
                }
            });
        });

        if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });
        if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (backdrop) backdrop.addEventListener('click', closeModal);

        document.addEventListener('keydown', (e) => {
            if (!modal.classList.contains('open')) return;
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowRight') showNext();
            if (e.key === 'ArrowLeft') showPrev();
        });
    }

    /* =========================================================
       DYNAMIC PORTFOLIO HYDRATION (POSTGRESQL & LARAVEL STORAGE)
    ========================================================= */
    const API_BASE = (function () {
        const p = window.location.port;
        if (p === '5500' || window.location.protocol === 'file:') {
            return 'http://my-portfolio.test';
        }
        return '';
    })();

    function initCmsLinks() {
        const p = window.location.port;
        const targetUrl = (p === '5500' || window.location.protocol === 'file:')
            ? 'http://my-portfolio.test/admin'
            : '/admin';
        document.querySelectorAll('.cms-nav-link').forEach(link => {
            link.href = targetUrl;
        });
    }

    function getEducationCategoryKey(cat) {
        if (!cat) return 'COLLEGE';
        const c = String(cat).toUpperCase();
        if (c.includes('ELEM') || c.includes('PRIMARY') || c.includes('GRADE')) return 'ELEMENTARY';
        if (c.includes('HIGH') || c.includes('SECONDARY') || c.includes('STRAND') || c.includes('SHS') || c.includes('JHS') || c.includes('GAS')) return 'HIGH_SCHOOL';
        if (c.includes('AWARD') || c.includes('HONOR') || c.includes('DEAN') || c.includes('MEDAL') || c.includes('ACHIEVE')) return 'AWARDS';
        return 'COLLEGE';
    }

    async function hydrateDynamicEducation() {
        const section = document.getElementById('education');
        if (!section) return;
        const container = section.querySelector('.container');
        if (!container) return;

        try {
            const res = await fetch(`${API_BASE}/api/portfolio/education`, { cache: 'no-store', headers: { 'Accept': 'application/json' } });
            if (!res.ok) return;
            const json = await res.json();
            const records = json.data;
            if (!records || records.length === 0) return;

            const heading = container.querySelector('.section-heading');

            // Count records per category
            const counts = {
                ALL: records.length,
                COLLEGE: records.filter(r => getEducationCategoryKey(r.category) === 'COLLEGE').length,
                HIGH_SCHOOL: records.filter(r => getEducationCategoryKey(r.category) === 'HIGH_SCHOOL').length,
                ELEMENTARY: records.filter(r => getEducationCategoryKey(r.category) === 'ELEMENTARY').length,
                AWARDS: records.filter(r => getEducationCategoryKey(r.category) === 'AWARDS').length
            };

            let currentLevel = 'ALL';

            // Remove existing static content or previous dynamic wrappers except heading
            const children = Array.from(container.children);
            children.forEach(ch => {
                if (ch !== heading) ch.remove();
            });

            // 1. Build Sub Bar Filter
            const subbarWrap = document.createElement('div');
            subbarWrap.className = 'education-subbar-wrap';
            subbarWrap.innerHTML = `
                <div class="education-subbar" role="tablist" aria-label="Education Level Filter">
                    <button type="button" class="education-subbar-btn active" data-level="ALL" role="tab" aria-selected="true">
                        <span class="edu-btn-icon">
                            <svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
                        </span>
                        <span>All Levels</span>
                        <span class="edu-btn-count">${counts.ALL}</span>
                    </button>
                    <button type="button" class="education-subbar-btn" data-level="COLLEGE" role="tab" aria-selected="false">
                        <span class="edu-btn-icon">
                            <svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>
                        </span>
                        <span>College</span>
                        <span class="edu-btn-count">${counts.COLLEGE}</span>
                    </button>
                    <button type="button" class="education-subbar-btn" data-level="HIGH_SCHOOL" role="tab" aria-selected="false">
                        <span class="edu-btn-icon">
                            <svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
                        </span>
                        <span>High School</span>
                        <span class="edu-btn-count">${counts.HIGH_SCHOOL}</span>
                    </button>
                    <button type="button" class="education-subbar-btn" data-level="ELEMENTARY" role="tab" aria-selected="false">
                        <span class="edu-btn-icon">
                            <svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                        </span>
                        <span>Elementary</span>
                        <span class="edu-btn-count">${counts.ELEMENTARY}</span>
                    </button>
                    <button type="button" class="education-subbar-btn" data-level="AWARDS" role="tab" aria-selected="false">
                        <span class="edu-btn-icon">
                            <svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
                        </span>
                        <span>College Awards</span>
                        <span class="edu-btn-count">${counts.AWARDS}</span>
                    </button>
                </div>
            `;
            container.appendChild(subbarWrap);

            // 2. Cards Wrapper
            const wrapper = document.createElement('div');
            wrapper.id = 'dynamic-education-wrapper';
            container.appendChild(wrapper);

            function renderCards(filterLevel) {
                const filtered = records.filter(r => {
                    if (filterLevel === 'ALL') return true;
                    return getEducationCategoryKey(r.category) === filterLevel;
                });

                if (filtered.length === 0) {
                    const levelNames = {
                        COLLEGE: 'College Degree',
                        HIGH_SCHOOL: 'High School',
                        ELEMENTARY: 'Elementary',
                        AWARDS: 'College Awards & Academic Honors'
                    };
                    wrapper.innerHTML = `
                        <div class="education-empty-state active">
                            <div class="education-empty-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>
                            </div>
                            <h3 class="education-empty-title">No ${levelNames[filterLevel] || 'Records'} Added Yet</h3>
                            <p class="education-empty-desc">You can add your ${levelNames[filterLevel] || 'academic milestones'} anytime through the WayneTech Admin Dashboard.</p>
                        </div>
                    `;
                    return;
                }

                let html = '';
                filtered.forEach(rec => {
                    const catKey = getEducationCategoryKey(rec.category);
                    const primaryMediaItem = (rec.media && rec.media.length > 0)
                        ? (rec.media.find(m => m.is_primary) || rec.media[0])
                        : null;
                    const logo = primaryMediaItem ? primaryMediaItem.url : 'image/dssc-logo.png';
                    const year = rec.academic_year || '2024 — PRESENT';
                    const title = rec.title;
                    const subtitle = rec.subtitle || 'Davao Del Sur State College (DSSC)';
                    const location = rec.location ? `<span class="education-school-badge">${rec.location}</span>` : '';
                    const desc = rec.description ? `<p style="color: var(--text-secondary); margin-top: 10px; font-size: 0.95rem; line-height: 1.6;">${rec.description}</p>` : '';

                    // Badge formatting
                    const badgeClasses = {
                        COLLEGE: 'badge-college',
                        HIGH_SCHOOL: 'badge-high_school',
                        ELEMENTARY: 'badge-elementary',
                        AWARDS: 'badge-awards'
                    };
                    const badgeLabels = {
                        COLLEGE: "BACHELOR'S DEGREE",
                        HIGH_SCHOOL: 'HIGH SCHOOL',
                        ELEMENTARY: 'ELEMENTARY',
                        AWARDS: 'ACADEMIC AWARD & HONOR'
                    };
                    const badgeClass = badgeClasses[catKey] || 'badge-college';
                    const badgeText = rec.category || badgeLabels[catKey] || 'EDUCATION';

                    let highlightsHtml = '';
                    if (rec.highlights && rec.highlights.length > 0) {
                        const highlightsTitle = catKey === 'AWARDS' ? 'Key Honors & Recognitions' : 'Relevant Areas of Study & Skills';
                        highlightsHtml = `
                            <div class="subjects active" style="margin-top: 24px; margin-bottom: 24px;">
                                <h3>${highlightsTitle}</h3>
                                <div class="subject-list">
                                    ${rec.highlights.map(h => `<span>${h}</span>`).join('')}
                                </div>
                            </div>
                        `;
                    }

                    let mediaStripHtml = '';
                    if (rec.media && rec.media.length > 0) {
                        mediaStripHtml = `
                            <div class="education-media-section" style="margin-top: 18px;">
                                <div class="education-gallery-label" style="display: flex; align-items: center; gap: 6px; font-size: 0.75rem; font-family: var(--font-mono); color: var(--accent); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">
                                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                    <span>Milestone Photos &amp; Certificates (${rec.media.length}) &bull; Click to enlarge</span>
                                </div>
                                <div class="education-gallery-strip">
                                    ${rec.media.map((m, mIdx) => `
                                        <div class="education-gallery-thumb" 
                                            role="button" tabindex="0"
                                            data-media-type="${m.media_type}"
                                            data-img="${m.url}" 
                                            data-badge="${badgeText}"
                                            data-title="${title.replace(/"/g, '&quot;')}"
                                            data-caption="${(m.caption || `${title} — Photo ${mIdx + 1}`).replace(/"/g, '&quot;')}"
                                            data-desc="${(rec.description || '').replace(/"/g, '&quot;')}"
                                            title="${(m.caption || `${title} — Photo ${mIdx + 1}`).replace(/"/g, '&quot;')}">
                                            ${m.media_type === 'video'
                                                ? `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#0b0e14;color:#ffd700;"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>`
                                                : `<img src="${m.url}" alt="${(m.caption || title).replace(/"/g, '&quot;')}" loading="lazy" onerror="this.src='image/dssc-logo.png'">`
                                            }
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `;
                    }

                    html += `
                        <div class="education-card active" style="margin-bottom: 24px;">
                            <div class="education-meta-col">
                                <div class="education-logo-wrap${primaryMediaItem ? ' has-media' : ''}" 
                                    title="${primaryMediaItem ? 'Click to view full photo' : subtitle}"
                                    ${primaryMediaItem ? `
                                        role="button" tabindex="0"
                                        data-media-type="${primaryMediaItem.media_type}"
                                        data-img="${primaryMediaItem.url}"
                                        data-badge="${badgeText}"
                                        data-title="${title.replace(/"/g, '&quot;')}"
                                        data-caption="${(primaryMediaItem.caption || subtitle).replace(/"/g, '&quot;')}"
                                        data-desc="${(rec.description || '').replace(/"/g, '&quot;')}"
                                    ` : ''}>
                                    <img src="${logo}" alt="${subtitle} Official Logo" class="education-school-logo" onerror="this.src='image/dssc-logo.png'">
                                </div>
                                <div class="education-year">
                                    ${year.replace(/—|-/, '<br><span>')}</span>
                                </div>
                            </div>

                            <div class="education-info">
                                <span class="edu-level-badge ${badgeClass}">${badgeText}</span>
                                <h3>${title}</h3>
                                <div class="education-school-row">
                                    <span class="education-school-name">${subtitle}</span>
                                    ${location}
                                </div>
                                ${desc}
                                ${mediaStripHtml}
                            </div>
                        </div>
                        ${highlightsHtml}
                    `;
                });

                wrapper.innerHTML = html;

                // Re-bind thumbnail and logo click events for lightbox modal
                wrapper.querySelectorAll('.education-gallery-thumb, .education-logo-wrap.has-media').forEach(thumb => {
                    thumb.addEventListener('click', () => {
                        if (window.openExtracurricularModalWithCard) {
                            window.openExtracurricularModalWithCard(thumb);
                        }
                    });
                    thumb.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            if (window.openExtracurricularModalWithCard) {
                                window.openExtracurricularModalWithCard(thumb);
                            }
                        }
                    });
                });

                if (window.observeReveals) {
                    window.observeReveals();
                }
            }

            // Initial render: show All Levels
            renderCards(currentLevel);

            // 3. Bind Sub Bar click events
            subbarWrap.querySelectorAll('.education-subbar-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const level = btn.getAttribute('data-level');
                    if (level === currentLevel) return;

                    currentLevel = level;
                    subbarWrap.querySelectorAll('.education-subbar-btn').forEach(b => {
                        const isActive = b === btn;
                        b.classList.toggle('active', isActive);
                        b.setAttribute('aria-selected', isActive ? 'true' : 'false');
                    });

                    renderCards(currentLevel);
                });
            });

        } catch (err) {
            console.warn('Hydrate education failed:', err);
        }
    }

    async function hydrateDynamicExtracurricular() {
        const trackLeft = document.querySelector('.carousel-track.track-left');
        const trackRight = document.querySelector('.carousel-track.track-right');
        if (!trackLeft || !trackRight) return;

        try {
            const res = await fetch(`${API_BASE}/api/portfolio/extracurricular`, { cache: 'no-store', headers: { 'Accept': 'application/json' } });
            if (!res.ok) return;
            const json = await res.json();
            const records = json.data;
            if (!records || records.length === 0) return;

            const allItems = [];
            records.forEach(rec => {
                if (rec.media && rec.media.length > 0) {
                    rec.media.forEach(m => {
                        allItems.push({
                            id: m.id,
                            media_type: m.media_type,
                            url: m.url,
                            caption: m.caption,
                            title: rec.title,
                            subtitle: rec.subtitle,
                            category: rec.category,
                            academic_year: rec.academic_year,
                            location: rec.location,
                            description: rec.description
                        });
                    });
                } else {
                    allItems.push({
                        id: rec.id,
                        media_type: 'image',
                        url: 'image/extra-mtapo-whitesand.jpg',
                        caption: rec.subtitle || rec.title,
                        title: rec.title,
                        subtitle: rec.subtitle,
                        category: rec.category,
                        academic_year: rec.academic_year,
                        location: rec.location,
                        description: rec.description
                    });
                }
            });

            const track1Items = [];
            const track2Items = [];

            allItems.forEach((item, idx) => {
                const cat = (item.category || '').toUpperCase();
                if (cat === 'MOUNTAINEERING' || cat === 'OUTDOOR') {
                    track1Items.push(item);
                } else if (cat === 'LITURGICAL' || cat === 'SPORTS' || cat === 'COMMUNITY' || cat === 'AGRICULTURE') {
                    track2Items.push(item);
                } else {
                    if (idx % 2 === 0) track1Items.push(item);
                    else track2Items.push(item);
                }
            });

            if (track1Items.length === 0) track1Items.push(...allItems);
            if (track2Items.length === 0) track2Items.push(...allItems);

            function buildCardHtml(item) {
                const isVideo = item.media_type === 'video';
                const safeTitle = (item.title || '').replace(/"/g, '&quot;');
                const safeDesc = (item.description || '').replace(/"/g, '&quot;');
                const safeBadge = (item.category || 'EXPEDITION').replace(/"/g, '&quot;');
                const safeSub = (item.caption || item.subtitle || item.location || '').replace(/"/g, '&quot;');

                return `
                    <div class="carousel-card" tabindex="0" role="button" aria-label="${safeTitle}"
                        data-media-type="${item.media_type}"
                        data-img="${item.url}"
                        data-badge="${safeBadge}"
                        data-title="${safeTitle}"
                        data-desc="${safeDesc}"
                        data-caption="${safeSub}">
                        <div class="carousel-img-wrap">
                            ${isVideo ? `
                                <div class="carousel-card-video-indicator">
                                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                                    <span>VIDEO</span>
                                </div>
                                <video src="${item.url}" preload="metadata" muted playsinline style="width:100%;height:100%;object-fit:cover;"></video>
                            ` : `
                                <img src="${item.url}" alt="${safeTitle}" loading="lazy">
                            `}
                            <span class="carousel-badge">${safeBadge}</span>
                        </div>
                        <div class="carousel-card-caption">
                            <h4>${safeTitle}</h4>
                            <p>${safeSub}</p>
                        </div>
                    </div>
                `;
            }

            const t1Html = track1Items.map(buildCardHtml).join('');
            trackLeft.innerHTML = t1Html + t1Html;

            const t2Html = track2Items.map(buildCardHtml).join('');
            trackRight.innerHTML = t2Html + t2Html;

            document.querySelectorAll('.carousel-card').forEach(card => {
                card.addEventListener('click', () => {
                    if (window.openExtracurricularModalWithCard) {
                        window.openExtracurricularModalWithCard(card);
                    }
                });
                card.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (window.openExtracurricularModalWithCard) {
                            window.openExtracurricularModalWithCard(card);
                        }
                    }
                });
            });

        } catch (err) {
            console.warn('Hydrate extracurricular failed:', err);
        }
    }

    async function hydrateDynamicCampusLife() {
        const grid = document.querySelector('#campus-life .gallery-grid.campus-life-grid') || document.querySelector('#campus-life .gallery-grid');
        if (!grid) return;

        try {
            const res = await fetch(`${API_BASE}/api/portfolio/campus-life`, { cache: 'no-store', headers: { 'Accept': 'application/json' } });
            if (!res.ok) return;
            const json = await res.json();
            const records = json.data;
            if (!records || records.length === 0) return;

            grid.innerHTML = records.map((rec, recIdx) => {
                const mediaList = rec.media && rec.media.length > 0 ? rec.media : [];
                const safeTitle = (rec.title || '').replace(/"/g, '&quot;');
                const safeCategory = (rec.category || 'CAMPUS LIFE').replace(/"/g, '&quot;');
                const safeDesc = (rec.description || '').replace(/"/g, '&quot;');
                const delayClass = recIdx === 1 ? 'reveal-delay-1' : (recIdx === 2 ? 'reveal-delay-2' : '');

                let slidesHtml = '';
                let dotsHtml = '';

                if (mediaList.length > 0) {
                    slidesHtml = mediaList.map((m, mIdx) => {
                        const isActive = mIdx === 0 ? ' active' : '';
                        const safeCaption = (m.caption || rec.title || '').replace(/"/g, '&quot;');
                        if (m.media_type === 'video') {
                            return `<video src="${m.url}" class="gallery-slide${isActive}" controls muted playsinline preload="metadata"></video>`;
                        } else {
                            return `<img src="${m.url}" alt="${safeCaption}" class="gallery-slide${isActive}" loading="lazy">`;
                        }
                    }).join('');

                    if (mediaList.length > 1) {
                        dotsHtml = `
                            <div class="gallery-slider-nav" aria-label="Photo Controls">
                                ${mediaList.map((m, mIdx) => `
                                    <button type="button" class="gallery-slider-dot${mIdx === 0 ? ' active' : ''}" 
                                        aria-label="View Photo ${mIdx + 1}" data-slide="${mIdx}" title="${(m.caption || `Slide ${mIdx + 1}`).replace(/"/g, '&quot;')}"></button>
                                `).join('')}
                            </div>
                        `;
                    }
                } else {
                    slidesHtml = `<div class="gallery-slide active flex items-center justify-center bg-batNavy text-slate-500"><p class="text-xs font-mono">No media</p></div>`;
                }

                return `
                    <div class="gallery-card gallery-card-slider active ${delayClass}">
                        <div class="gallery-img-box gallery-slider-box" id="campus-slider-box-${rec.id}">
                            ${slidesHtml}
                            <span class="gallery-category">${safeCategory}</span>
                            ${dotsHtml}
                        </div>
                        <div class="gallery-info">
                            <h3>${safeTitle}</h3>
                            <p>${safeDesc}</p>
                        </div>
                    </div>
                `;
            }).join('');

            // Re-initialize slider controls for newly rendered sliders
            initGallerySliders();

            if (window.observeReveals) {
                window.observeReveals();
            }

        } catch (err) {
            console.warn('Hydrate campus life failed:', err);
        }
    }

    function init() {
        initCmsLinks();
        buildChatbot();
        initProjectModal();
        initGallerySliders();
        initExtracurricularModal();
        hydrateDynamicEducation();
        hydrateDynamicExtracurricular();
        hydrateDynamicCampusLife();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
