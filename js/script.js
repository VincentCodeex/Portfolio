/* ==========================================================
   VDC AI ASSISTANT — Portfolio Chatbot
   Knowledge-base driven, no external API needed.
   Answers questions about Vincent Anthony P. Dela Cruz portfolio.
========================================================== */
(function () {
    'use strict';
    const KB = {
        name:     { full: 'Vincent Anthony P. Dela Cruz', nickname: 'Vincent', initials: 'VDC' },
        role:     'IT Student & Aspiring Software Developer',
        school:   'Davao Del Sur State College',
        degree:   'Bachelor of Science in Information Technology',
        year:     '3rd Year IT Student',
        location: 'Digos City, Davao del Sur, Philippines',
        email:    'vincentanthony8@gmail.com',
        phone:    '0939 966 9755',
        github:   'github.com/VincentCodeex',
        facebook: 'facebook.com/vincent.delacruz.89667',
        about: [
            'I am currently pursuing a Bachelor of Science in Information Technology at Davao Del Sur State College.',
            'My studies have given me solid foundational experience in object-oriented programming, database management, system architecture, and modern web technologies.',
            'Driven by curiosity and a desire to engineer practical solutions, I constantly expand my skill set through building software projects, practicing algorithm challenges, and exploring emerging computing paradigms such as blockchain and distributed access control.',
            'I have 2+ years studying IT, 4+ core projects, and 8+ technologies under my belt.'
        ],
        skills: {
            programming: ['Java (OOP & Core)','HTML5 & CSS3','JavaScript (ES6+)','SQL Scripting','Object-Oriented Design'],
            database:    ['MySQL Database','Relational Schema Design','CRUD Operations','Data Normalization','Query Optimization'],
            web:         ['Responsive Web Layouts','CSS Grid & Flexbox','DOM Manipulation','Modern UI/UX Principles','Cross-Browser Compatibility'],
            tools:       ['Visual Studio Code','NetBeans IDE','MySQL Workbench','Git & GitHub','Problem Solving & Debugging']
        },
        education: {
            degree:   'Bachelor of Science in Information Technology',
            school:   'Davao Del Sur State College',
            year:     '3rd Year (2024 – Present)',
            subjects: ['Programming Fundamentals','Object-Oriented Programming (Java)','Database Systems & MySQL','Web Development (HTML/CSS/JS)','Systems Analysis & Design','Information Management','Computer Networking & Security','Software Engineering']
        },
        experience: {
            role:   'Student Developer',
            where:  'Academic & Personal Projects',
            period: '2024 – Present',
            desc:   'Actively designing and building applications spanning desktop systems, databases, and responsive web platforms. Gained practical experience in full lifecycle software engineering—from requirement gathering and relational database design to user interface prototyping and testing. Developed applications in Java, MySQL, HTML5, CSS3, and JavaScript, focusing on code readability, modular architecture, and secure data handling.'
        },
        projects: [
            { id:'01', name:'Hybrid Blockchain-Based Voting System',   type:'Academic / Capstone', tags:['Blockchain','ABAC','Cryptography','Database'], desc:'A secure election platform combining blockchain distributed ledgers, Attribute-Based Access Control (ABAC), and off-chain database storage to guarantee tamper-proof voter authorization and decentralized result audits.' },
            { id:'02', name:'Student Information Management System',   type:'Java & MySQL',         tags:['Java','MySQL','NetBeans','GUI Development'], desc:'A desktop management system featuring a graphical user interface connected to a MySQL relational database for managing student enrollments, course records, and academic grade evaluations.' },
            { id:'03', name:'Personal Portfolio Website',              type:'Web Application',      tags:['HTML5','CSS3','JavaScript','UI/UX'],          desc:'A responsive personal portfolio featuring custom CSS theme switching (Dark/Light mode), glassmorphism pill navigation, and dynamic section showcases with optimized typography and layouts.' },
            { id:'04', name:'Login & Authentication System',          type:'Java',                 tags:['Java','MySQL','Security','Authentication'],   desc:'A database-backed authentication system with encrypted credential verification, input validation, and session handling to demonstrate secure user access control.' }
        ],
        awards: [
            { name:"Dean's Lister Academic Honor Award",   org:'Davao Del Sur State College',  year:'AY 2023–2024', badge:'Honor Roll',       desc:"Conferred in recognition of sustained academic excellence, superior GPA of 1.25, and high scholastic standing across all core IT and computer science subjects." },
            { name:'Inter-Collegiate Hackathon Champion',  org:'Regional Student DevCon',       year:'2024',         badge:'1st Place Winner', desc:'Awarded 1st place in an intensive 24-hour rapid development hackathon for prototyping an emergency notification and dispatch web application serving local community responders.' },
            { name:'Best Capstone IT Innovation Award',    org:'College of Computer Studies',   year:'2024',         badge:'Innovation Award', desc:'Honored for the innovative engineering and architectural design of the Hybrid Blockchain-Based Voting System, recognized for advancing verifiable cryptography and security protocols.' }
        ],
        certificates: [
            { name:'Java Foundations & Software Development',          issuer:'Oracle Academy / Tech Certify Institute', date:'Oct 2023', id:'JP-SD-98765',      desc:'Comprehensive certification covering object-oriented design principles, Java data structures, exception handling, multi-threaded programming, and clean software development standards.' },
            { name:'Full Stack Web Development & Responsive Design',   issuer:'The Elite Tech Academy',                 date:'Oct 2023', id:'TETA-FS-789012',   desc:'Verified mastery in building modern responsive websites, progressive layout architecture, semantic HTML5, CSS3 animations, and interactive JavaScript DOM manipulation.' },
            { name:'Database Management & SQL System Design',          issuer:'Global Data Academy',                    date:'Dec 2023', id:'GDA-SQL-5421',      desc:'Specialized credential covering relational database modeling, SQL DDL/DML, stored procedures, indexing techniques, and relational integrity management in MySQL.' },
            { name:'Network Fundamentals & IT Infrastructure',         issuer:'Cisco Networking Academy',               date:'Jan 2024', id:'CSCO-NET-33190',    desc:'Fundamental training in network architectures, IPv4/IPv6 subnetting, switch and router configuration, TCP/IP protocol stack, and cybersecurity baseline practices.' }
        ],
        goals: 'My mission is to constantly expand my technical acumen in software engineering, database design, and information security by taking on ambitious real-world challenges and crafting impactful digital solutions. Build. Learn. Improve.'
    };

    function getResponse(input) {
        const q = input.toLowerCase().trim();
        if (/^(hi|hello|hey|good\s*(morning|afternoon|evening|day)|howdy|sup|yo)\b/.test(q))
            return "Hi there! I'm VDC — your AI assistant for Vincent Anthony P. Dela Cruz's portfolio. Ask me anything about his skills, projects, education, awards, certifications, or contact info!";
        if (/\b(what is vdc|who is vdc|vdc meaning|vdc stand)\b/.test(q))
            return "VDC stands for *Vincent Dela Cruz* — the initials of the portfolio owner. I'm the VDC AI Assistant, here to answer any question about his background!";
        if (/\b(who are you|what are you|your name|introduce yourself|about you)\b/.test(q))
            return "I'm *VDC*, the AI assistant for Vincent Anthony P. Dela Cruz's portfolio. I know everything about Vincent — his education, projects, skills, awards, certifications, and contact info. What would you like to know?";
        if (/\b(who is vincent|about vincent|who is he|about him|tell me about|background|introduce)\b/.test(q))
            return "*Vincent Anthony P. Dela Cruz* is an IT Student & Aspiring Software Developer from Digos City, Davao del Sur, Philippines.\n\n" + KB.about.join("\n\n");
        if (/\bname\b/.test(q) && !/\b(project|cert|award)\b/.test(q))
            return "His full name is *Vincent Anthony P. Dela Cruz*. He goes by Vincent, and his initials are VDC.";
        if (/\b(location|where|city|province|address|live|from)\b/.test(q))
            return "Vincent is based in *" + KB.location + "*.";
        if (/\b(educ|school|college|university|degree|study|course|subject|year|student|bsit)\b/.test(q))
            return "*Education**\n\n*" + KB.education.degree + "*\n" + KB.education.school + "\n" + KB.education.year + "\n\n**Relevant Subjects:* " + KB.education.subjects.join(', ');
        if (/\b(experience|work|job|intern|student developer)\b/.test(q))
            return "*Experience**\n\n*" + KB.experience.role + "** @ " + KB.experience.where + " (" + KB.experience.period + ")\n\n" + KB.experience.desc;
        if (/\b(skill|tech|stack|know|language|profic|capab)\b/.test(q) && !/\b(project|award|cert)\b/.test(q)) {
            const s = KB.skills;
            return "*Technical Skills**\n\n**Programming:* " + s.programming.join(', ') + "\n\n**Database:** " + s.database.join(', ') + "\n\n**Web Dev:** " + s.web.join(', ') + "\n\n**Tools:** " + s.tools.join(', ');
        }
        if (/\b(java|oop)\b/.test(q))
            return "Vincent is proficient in *Java (OOP & Core)*, including data structures, exception handling, and GUI development (NetBeans IDE). He has built multiple desktop applications with Java + MySQL.";
        if (/\b(web|html|css|javascript|js|frontend|responsive)\b/.test(q))
            return "Vincent builds *responsive web applications* using HTML5, CSS3, and JavaScript (ES6+). He is skilled in CSS Grid, Flexbox, DOM manipulation, and modern UI/UX design principles — as seen in this portfolio!";
        if (/\b(database|mysql|sql|db)\b/.test(q))
            return "Vincent is experienced in *MySQL database design*, including relational schema design, normalization, CRUD operations, stored procedures, indexing, and query optimization. Certified by Global Data Academy.";
        if (/\b(blockchain|abac|crypto|voting)\b/.test(q))
            return "His *capstone project* is a Hybrid Blockchain-Based Voting System — combining blockchain distributed ledgers, ABAC, and off-chain database storage for tamper-proof voter authorization. It won the *Best Capstone IT Innovation Award*!";
        if (/\b(project|built|build|made|creat|develop|capstone)\b/.test(q))
            return "*Selected Projects**\n\n" + KB.projects.map(p => "*" + p.id + ". " + p.name + "** (" + p.type + ")\n" + p.desc).join('\n\n');
        for (const p of KB.projects) {
            const words = p.name.toLowerCase().split(' ');
            if (words.some(w => w.length > 4 && q.includes(w)))
                return "*" + p.name + "* (" + p.type + ")\nTags: " + p.tags.join(', ') + "\n\n" + p.desc;
        }
        if (/\b(award|honor|achiev|recognition|prize|winner|hackathon|dean)\b/.test(q))
            return "*Honors & Awards**\n\n" + KB.awards.map(a => "*" + a.name + "** — " + a.org + " (" + a.year + ")\n" + a.desc).join('\n\n');
        if (/\bdean/.test(q)) {
            const a = KB.awards[0];
            return "*" + a.name + "* (" + a.org + ", " + a.year + ")\nGPA: 1.25 — Top Rank\n\n" + a.desc;
        }
        if (/\b(cert|credential|licens|oracle|cisco|academy)\b/.test(q))
            return "*Certificates & Credentials**\n\n" + KB.certificates.map(c => "*" + c.name + "**\nIssued by: " + c.issuer + " (" + c.date + ") | ID: " + c.id + "\n" + c.desc).join('\n\n');
        if (/\b(contact|email|phone|reach|message|call|facebook|github|social)\b/.test(q))
            return "**Contact Vincent Dela Cruz**\n\nEmail: " + KB.email + "\nPhone: " + KB.phone + "\nGitHub: " + KB.github + "\nFacebook: " + KB.facebook + "\nLocation: " + KB.location;
        if (/\b(goal|mission|philosophy|dream|aspir|plan|future)\b/.test(q))
            return "**Vincent's Core Philosophy**\n\n\"" + KB.goals + "\"";
        if (/\b(gallery|activity|event|campus|summit|workshop|defense)\b/.test(q))
            return "**Campus Life & Activities**\n\nVincent has participated in:\n- Collaborative Coding Sprints (Hackathons)\n- Regional Tech Summit & Seminars on AI, Cloud & Software Engineering careers\n- Capstone System Defense & Presentations\n- Hardware & Network Configuration Workshops in the campus IT lab";
        if (/\bgpa\b/.test(q))
            return "Vincent achieved a *GPA of 1.25* (Top Rank) during AY 2023–2024, earning the Dean's Lister Academic Honor Award at Davao Del Sur State College.";
        if (/\b(stat|how many|number of|count)\b/.test(q))
            return "Quick stats:\n- *2+ years* studying IT\n- *4+ core projects* built\n- *8+ technologies* mastered\n- *3 awards* won\n- *4 certifications* earned";
        const suggestions = ["his education", "his projects", "his skills", "campus activities", "contact info"];
        const pick = suggestions[Math.floor(Math.random() * suggestions.length)];
        return "I'm not sure about that — but I know everything about Vincent's portfolio! Try asking about " + pick + ", or anything else you're curious about.";
    }

    const CHIPS = [
        { label: 'Who is Vincent?',  q: 'Who is Vincent?' },
        { label: 'Projects',        q: 'What projects has he built?' },
        { label: 'Skills',          q: 'What are his technical skills?' },
        { label: 'Education',       q: 'What is his education?' },
        { label: 'Awards',          q: 'What awards has he won?' },
        { label: 'Certificates',    q: 'What certificates does he have?' },
        { label: 'Gallery',         q: 'Tell me about his campus activities and presentations.' },
        { label: 'Contact',         q: 'How can I contact him?' }
    ];

    function buildChatbot() {
        const AVATAR = 'image/vvv.png';

        const style = document.createElement('style');
        style.id = 'vdc-ai-style';
        style.textContent = `
#hga-fab{position:fixed;bottom:28px;right:28px;z-index:9000;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#021a0d,#041208);border:2px solid #00ff88;border-radius:50%;width:56px;height:56px;padding:0;box-shadow:0 0 20px rgba(0,255,136,.5),0 8px 30px rgba(0,0,0,.6);cursor:pointer;transition:box-shadow .3s ease,transform .3s cubic-bezier(.34,1.56,.64,1);user-select:none;font-family:inherit;position:fixed;}
#hga-fab:hover{transform:scale(1.1);box-shadow:0 0 32px rgba(0,255,136,.8),0 8px 30px rgba(0,0,0,.7);}
.hga-fab-avatar{width:48px;height:48px;border-radius:50%;object-fit:cover;flex-shrink:0;display:block;}
.hga-fab-dot{position:absolute;bottom:3px;right:3px;width:11px;height:11px;border-radius:50%;background:#00ff88;border:2px solid #021a0d;box-shadow:0 0 8px #00ff88;animation:hgaFabPulse 1.8s ease-in-out infinite;pointer-events:none;}
@keyframes hgaFabPulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.5;transform:scale(.8);}}
#hga-chat{position:fixed;bottom:90px;right:28px;z-index:9001;width:360px;max-width:calc(100vw - 32px);height:520px;max-height:calc(100vh - 120px);display:flex;flex-direction:column;background:var(--bg-card,#0b1610);border:1px solid rgba(0,255,136,.3);border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,.8),0 0 40px rgba(0,255,136,.12);overflow:hidden;transform:scale(.92) translateY(20px);opacity:0;pointer-events:none;transition:transform .35s cubic-bezier(.16,1,.3,1),opacity .3s ease;}
#hga-chat.open{transform:scale(1) translateY(0);opacity:1;pointer-events:all;}
.hga-hdr{display:flex;align-items:center;gap:12px;padding:14px 16px;background:linear-gradient(135deg,rgba(0,255,136,.1),rgba(0,255,136,.04));border-bottom:1px solid rgba(0,255,136,.2);flex-shrink:0;}
.hga-hdr-avatar{width:40px;height:40px;border-radius:50%;object-fit:cover;border:2px solid #00ff88;box-shadow:0 0 12px rgba(0,255,136,.5);}
.hga-hdr-name{font-size:.86rem;font-weight:800;color:#00ff88;letter-spacing:1px;margin-bottom:2px;}
.hga-hdr-status{font-size:.68rem;color:var(--text-muted,#5c7865);display:flex;align-items:center;gap:5px;}
.hga-hdr-status::before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:#00ff88;box-shadow:0 0 6px #00ff88;flex-shrink:0;}
.hga-x{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:var(--text-muted,#5c7865);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:.9rem;transition:all .2s ease;margin-left:auto;flex-shrink:0;}
.hga-x:hover{background:rgba(255,50,50,.15);border-color:rgba(255,50,50,.4);color:#ff5555;}
.hga-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth;}
.hga-msgs::-webkit-scrollbar{width:4px;}
.hga-msgs::-webkit-scrollbar-thumb{background:rgba(0,255,136,.25);border-radius:4px;}
.hga-row{display:flex;gap:8px;align-items:flex-end;animation:hgaMsgIn .3s ease both;}
@keyframes hgaMsgIn{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
.hga-row.user{flex-direction:row-reverse;}
.hga-row-avatar{width:26px;height:26px;border-radius:50%;object-fit:cover;border:1.5px solid rgba(0,255,136,.5);flex-shrink:0;}
.hga-bub{max-width:82%;padding:9px 13px;border-radius:16px;font-size:.81rem;line-height:1.55;word-break:break-word;}
.hga-row.bot .hga-bub{background:rgba(0,255,136,.1);border:1px solid rgba(0,255,136,.2);color:var(--text-primary,#f0fdf4);border-bottom-left-radius:4px;}
.hga-row.user .hga-bub{background:rgba(0,255,136,.17);border:1px solid rgba(0,255,136,.35);color:var(--text-primary,#f0fdf4);border-bottom-right-radius:4px;}
.hga-bub strong{color:#00ff88;font-weight:700;}
.hga-typing-bub{display:flex;gap:4px;padding:10px 14px;background:rgba(0,255,136,.07);border:1px solid rgba(0,255,136,.15);border-radius:16px;border-bottom-left-radius:4px;width:fit-content;}
.hga-typing-bub span{width:6px;height:6px;border-radius:50%;background:#00ff88;animation:hgaTyp 1.2s ease-in-out infinite;}
.hga-typing-bub span:nth-child(2){animation-delay:.2s;}
.hga-typing-bub span:nth-child(3){animation-delay:.4s;}
@keyframes hgaTyp{0%,100%{transform:translateY(0);opacity:.4;}50%{transform:translateY(-5px);opacity:1;}}
.hga-chips{display:flex;flex-wrap:wrap;gap:5px;padding:8px 14px;border-top:1px solid rgba(0,255,136,.12);flex-shrink:0;}
.hga-chip{font-size:.69rem;padding:4px 10px;border-radius:50px;background:rgba(0,255,136,.08);border:1px solid rgba(0,255,136,.25);color:#00ff88;cursor:pointer;white-space:nowrap;transition:all .2s ease;font-family:inherit;}
.hga-chip:hover{background:rgba(0,255,136,.2);box-shadow:0 0 8px rgba(0,255,136,.3);}
.hga-input-row{display:flex;gap:8px;padding:10px 12px;border-top:1px solid rgba(0,255,136,.15);flex-shrink:0;}
.hga-inp{flex:1;background:#070f0a;border:1px solid rgba(0,255,136,.25);border-radius:50px;padding:8px 15px;color:var(--text-primary,#f0fdf4);font-size:.81rem;outline:none;font-family:inherit;transition:border-color .2s ease;}
.hga-inp:focus{border-color:#00ff88;box-shadow:0 0 8px rgba(0,255,136,.25);}
.hga-inp::placeholder{color:rgba(240,253,244,.3);}
.hga-send-btn{width:34px;height:34px;border-radius:50%;background:#00ff88;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#021a0d;transition:all .2s ease;flex-shrink:0;}
.hga-send-btn:hover{background:#00d670;transform:scale(1.08);}
.hga-send-btn svg{width:13px;height:13px;}
[data-theme="light"] #hga-chat{background:#ffffff;border-color:rgba(5,150,105,.35);}
[data-theme="light"] .hga-hdr{background:linear-gradient(135deg,rgba(5,150,105,.08),rgba(5,150,105,.03));border-bottom-color:rgba(5,150,105,.2);}
[data-theme="light"] .hga-hdr-name,[data-theme="light"] .hga-chip,.hga-bub strong{color:#059669;}
[data-theme="light"] .hga-bub strong{color:#047857;}
[data-theme="light"] .hga-row.bot .hga-bub{background:rgba(5,150,105,.07);border-color:rgba(5,150,105,.2);color:#062413;}
[data-theme="light"] .hga-row.user .hga-bub{background:rgba(5,150,105,.12);border-color:rgba(5,150,105,.3);color:#062413;}
[data-theme="light"] .hga-inp{background:#f0f9f4;border-color:rgba(5,150,105,.3);color:#062413;}
[data-theme="light"] .hga-inp::placeholder{color:rgba(6,36,19,.35);}
[data-theme="light"] #hga-fab{background:linear-gradient(135deg,#edfbf4,#d4f7e6);border-color:#059669;box-shadow:0 0 16px rgba(5,150,105,.4);}
[data-theme="light"] .hga-fab-dot{background:#059669;border-color:#edfbf4;box-shadow:0 0 6px #059669;}
[data-theme="light"] .hga-send-btn{background:#059669;}
[data-theme="light"] .hga-send-btn:hover{background:#047857;}
[data-theme="light"] .hga-typing-bub span{background:#059669;}
[data-theme="light"] .hga-hdr-status::before{background:#059669;box-shadow:0 0 6px #059669;}
@media(max-width:480px){#hga-chat{width:calc(100vw - 24px);right:12px;bottom:80px;}#hga-fab{right:12px;bottom:14px;}}
        `;
        document.head.appendChild(style);

        // FAB
        const fab = document.createElement('button');
        fab.id = 'hga-fab';
        fab.setAttribute('aria-label', 'Open VDC AI Assistant');
        fab.innerHTML = '<img src="' + AVATAR + '" class="hga-fab-avatar" alt="VDC"><span class="hga-fab-dot"></span>';

        // Window
        const win = document.createElement('div');
        win.id = 'hga-chat';
        win.setAttribute('role','dialog');
        win.innerHTML = `
<div class="hga-hdr">
  <img src="${AVATAR}" class="hga-hdr-avatar" alt="VDC">
  <div><div class="hga-hdr-name">VDC AI ASSISTANT</div><div class="hga-hdr-status">Online – Ask me anything</div></div>
  <button class="hga-x" aria-label="Close">✕</button>
</div>
<div class="hga-msgs" id="hga-msgs"></div>
<div class="hga-chips" id="hga-chips"></div>
<div class="hga-input-row">
  <input class="hga-inp" id="hga-inp" type="text" placeholder="Ask about Vincent's portfolio…" autocomplete="off" maxlength="200">
  <button class="hga-send-btn" id="hga-snd" aria-label="Send">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
  </button>
</div>`;

        document.body.append(fab, win);

        const msgsEl  = win.querySelector('#hga-msgs');
        const inpEl   = win.querySelector('#hga-inp');
        const sndBtn  = win.querySelector('#hga-snd');
        const chipsEl = win.querySelector('#hga-chips');
        const closeEl = win.querySelector('.hga-x');
        let isOpen = false;

        function fmt(t) { return t.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>'); }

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
        function killTyping() { const el=document.getElementById('hga-typ'); if(el)el.remove(); }

        function send(text) {
            if(!text.trim()) return;
            addMsg(text,'user'); inpEl.value = '';
            showTyping();
            setTimeout(() => { killTyping(); addMsg(getResponse(text),'bot'); }, 650 + Math.random()*400);
        }       

        CHIPS.forEach(c => {
            const btn = document.createElement('button');
            btn.className = 'hga-chip'; btn.textContent = c.label;
            btn.onclick = () => { send(c.q); btn.remove(); };
            chipsEl.appendChild(btn);
        });

        fab.onclick = () => {
            isOpen = !isOpen; win.classList.toggle('open', isOpen);
            if(isOpen && !msgsEl.children.length) setTimeout(()=>addMsg("Hi! I'm *VDC*, your AI guide for Vincent Anthony P. Dela Cruz's portfolio. Ask me about his education, projects, skills, awards, certifications, or how to contact him!",'bot'), 200);
            if(isOpen) inpEl.focus();
        };
        closeEl.onclick = () => { isOpen=false; win.classList.remove('open'); };
        sndBtn.onclick = () => send(inpEl.value);
        inpEl.addEventListener('keydown', e => { if(e.key==='Enter'){e.preventDefault();send(inpEl.value);} });
        document.addEventListener('keydown', e => { if(e.key==='Escape'&&isOpen){isOpen=false;win.classList.remove('open');} });
    }

    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',buildChatbot);
    else buildChatbot();
})();