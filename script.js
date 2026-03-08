// Smooth scrolling for nav links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

function sendMessage() {
    const input = document.getElementById("chatInput");
    const chatBody = document.getElementById("chatBody");

    if (input.value.trim() === "") return;

    const messageText = input.value;

    // Show user message
    const userMsg = document.createElement("div");
    userMsg.textContent = "You: " + messageText;
    userMsg.style.marginBottom = "8px";
    chatBody.appendChild(userMsg);

    // Send to EmailJS
    emailjs.send("service_3dxpgka", "template_vk40dmu", {
        from_name: "Portfolio Visitor",
        message: messageText
    }).then(function(response) {
        console.log("SUCCESS!", response.status, response.text);
    }, function(error) {
        console.log("FAILED...", error);
    });

    // Auto reply
    const botMsg = document.createElement("div");
    botMsg.textContent = "Rasula: You Can contact me with Contact Me Section. you can contact me while Email, Facebook, Instagram, linkdin! Thank you for contact me Have a nice day!";
    botMsg.style.color = "#64ffda";
    botMsg.style.marginBottom = "10px";

    setTimeout(() => {
        chatBody.appendChild(botMsg);
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 500);

    input.value = "";
}

// Search and highlight sections
document.getElementById("searchInput").addEventListener("keyup", function () {
    let filter = this.value.toLowerCase();
    let sections = document.querySelectorAll("section");

    sections.forEach(section => {
        let text = section.textContent.toLowerCase();
        if (filter !== "" && text.includes(filter)) {
            section.scrollIntoView({ behavior: "smooth", block: "center" });
            section.style.boxShadow = "0 0 25px #ffcc00";
            section.style.transition = "0.4s";
            setTimeout(() => { section.style.boxShadow = "none"; }, 2000);
        }
    });
});
// ==========================
// Quiz Data: 10 topics x 10 questions = 100
// ==========================
const quizData = [
    // Topic 0: Software Engineering Fundamentals
    [
        { question: "1. The most rigid SDLC model is:", options: ["Spiral","Agile","Waterfall","RAD"], answer: 2 },
        { question: "2. The Spiral model emphasizes:", options: ["Documentation","Risk analysis","Coding speed","Testing only"], answer: 1 },
        { question: "3. The V-Model is an extension of:", options: ["Agile","Waterfall","RAD","DevOps"], answer: 1 },
        { question: "4. Incremental model delivers software in:", options: ["One release","Phases","Increments","Modules only"], answer: 2 },
        { question: "5. DevOps promotes:", options: ["Separation of teams","Continuous collaboration","Manual deployment","Delayed testing"], answer: 1 },
        { question: "6. SRS stands for:", options: ["Software Requirement Specification","System Resource Sheet","Structured Requirement System","Software Risk Sheet"], answer: 0 },
        { question: "7. Non-functional requirement example:", options: ["Login feature","Search option","System response time","Payment gateway"], answer: 2 },
        { question: "8. Requirements elicitation technique:", options: ["Refactoring","Interview","Compilation","Deployment"], answer: 1 },
        { question: "9. Requirement traceability ensures:", options: ["Budget control","Testing coverage","Tracking requirement changes","Risk elimination"], answer: 2 },
        { question: "10. Use case describes:", options: ["Database structure","System interaction","Code structure","Risk factors"], answer: 1 },
    ],
    // Topic 1: Requirements Engineering
    [
        { question: "11. UML stands for:", options: ["Unified Modeling Language","Universal Modeling Logic","Unified Management Language","Universal Module Logic"], answer: 0 },
        { question: "12. Sequence diagram shows:", options: ["Data flow","Object interaction over time","Database relations","UI structure"], answer: 1 },
        { question: "13. Class diagram includes:", options: ["Actors","Attributes and methods","Use cases","Risks"], answer: 1 },
        { question: "14. Aggregation is represented by:", options: ["Solid diamond","Hollow diamond","Triangle","Dashed arrow"], answer: 1 },
        { question: "15. Activity diagram models:", options: ["Data storage","Workflow","Inheritance","Risk matrix"], answer: 1 },
        { question: "16. MVC separates:", options: ["Logic and database","Model View Controller","UI and server","Testing and coding"], answer: 1 },
        { question: "17. Microservices architecture promotes:", options: ["Monolithic design","Independent services","Centralized code","Large deployments"], answer: 1 },
        { question: "18. REST is mainly used for:", options: ["Database design","Web services","Testing","UML"], answer: 1 },
        { question: "19. High cohesion means:", options: ["Low responsibility","Focused responsibility","Tight dependency","High risk"], answer: 1 },
        { question: "20. Low coupling results in:", options: ["High dependency","Independent modules","Complex integration","Poor testing"], answer: 1 },
    ],

        // Topic 3: Software Architecture & Design Patterns
    [
        { question: "31. Agile values:", options: ["Documentation over software","Individuals over processes","Contracts over collaboration","Tools over interaction"], answer: 1 },
        { question: "32. Scrum sprint duration:", options: ["6 months","1–4 weeks","1 year","2 days"], answer: 1 },
        { question: "33. Product backlog owned by:", options: ["Scrum Master","Developer","Product Owner","Sponsor"], answer: 2 },
        { question: "34. Daily Scrum duration:", options: ["1 hour","30 minutes","15 minutes","2 hours"], answer: 2 },
        { question: "35. Burndown chart tracks:", options: ["Budget","Scope","Remaining work","Risk"], answer: 2 },
        { question: "36. ISO quality standard for software:", options: ["ISO 9001","ISO 27001","ISO 14001","ISO 45001"], answer: 0 },
        { question: "37. Corrective maintenance fixes:", options: ["Bugs","Performance","UI","Documentation"], answer: 0 },
        { question: "38. Preventive maintenance reduces:", options: ["Revenue","Future risks","Code size","Deployment time"], answer: 1 },
        { question: "39. Code review improves:", options: ["Risk exposure","Quality","Budget","HR"], answer: 1 },
        { question: "40. Technical debt results from:", options: ["Proper planning","Short-term solutions","Risk mitigation","Agile adoption"], answer: 1 },
    ],
    // Topic 4: Software Testing & QA
    [
        { question: "41. CI stands for:", options: ["Central Integration","Code Inspection","Continuous Integration","Continuous Implementation"], answer: 2 },
        { question: "42. CD stands for:", options: ["Code Deployment","Continuous Delivery","Central Distribution","Continuous Design"], answer: 1 },
        { question: "43. Docker is primarily used for:", options: ["Virtual machine management","Containerization","Database indexing","Version control"], answer: 1 },
        { question: "44. Git is a:", options: ["Deployment tool","Version control system","Testing framework","Cloud platform"], answer: 1 },
        { question: "45. Jenkins is mainly used for:", options: ["UI design","Automation and CI/CD","Database management","Risk monitoring"], answer: 1 },
        { question: "46. Which is a cloud platform?", options: ["Linux","Windows","Amazon Web Services","MySQL"], answer: 2 },
        { question: "47. SaaS stands for:", options: ["System as a Service","Software as a Service","Storage as a System","Security as a Software"], answer: 1 },
        { question: "48. Infrastructure as Code improves:", options: ["Manual configuration","Hardware installation","Automation","Documentation"], answer: 2 },
        { question: "49. Kubernetes is used to:", options: ["Write code","Manage containers","Monitor risks","Design UML"], answer: 1 },
        { question: "50. DevOps primarily improves:", options: ["Documentation","Deployment speed","Budget estimation","Risk avoidance"], answer: 1 },
    ],
    // Topic 5: DevOps & Modern Practices
    [
        { question: "51. A project is a:", options: ["Permanent operation","Temporary endeavor","Repetitive process","Daily task"], answer: 1 },
        { question: "52. Triple Constraint includes:", options: ["Risk HR Quality","Scope Time Cost","Marketing Cost HR","Scope Procurement Risk"], answer: 1 },
        { question: "53. Project Charter:", options: ["Closes project","Authorizes project","Defines procurement","Assigns developers"], answer: 1 },
        { question: "54. Project Sponsor:", options: ["Manages coding","Provides funding","Designs UML","Conducts testing"], answer: 1 },
        { question: "55. Stakeholder Register created during:", options: ["Closing","Execution","Initiation","Monitoring"], answer: 2 },
        { question: "56. WBS stands for:", options: ["Work Budget System","Work Breakdown Structure","Workflow Business Strategy","Work Balance Sheet"], answer: 1 },
        { question: "57. Scope creep refers to:", options: ["Budget increase","Uncontrolled scope change","Risk reduction","Schedule compression"], answer: 1 },
        { question: "58. Scope Baseline includes:", options: ["Risk register","WBS and scope statement","Communication plan","Budget report"], answer: 1 },
        { question: "59. Requirement validation ensures:", options: ["Coding completion","Client acceptance","Risk removal","Budget approval"], answer: 1 },
        { question: "60. Change requests approved by:", options: ["Sponsor","Developer","Change Control Board","Scrum Master"], answer: 2 },
    ],
    // Topic 6: Project Fundamentals & Scope
    [
        { question: "61. Gantt chart used for:", options: ["Risk analysis","Timeline scheduling","Cost control","Quality audit"], answer: 1 },
        { question: "62. Critical Path represents:", options: ["Shortest path","Most expensive task","Longest duration path","Highest risk task"], answer: 2 },
        { question: "63. Float indicates:", options: ["Budget surplus","Scheduling flexibility","Resource overload","Risk exposure"], answer: 1 },
        { question: "64. Fast tracking means:", options: ["Adding resources","Parallel task execution","Removing tasks","Reducing scope"], answer: 1 },
        { question: "65. Crashing means:", options: ["Removing risk","Adding resources to shorten schedule","Deleting tasks","Increasing scope"], answer: 1 },
        { question: "66. CPI formula:", options: ["AC/EV","EV/AC","PV/EV","BAC/EV"], answer: 1 },
        { question: "67. SPI formula:", options: ["EV/PV","AC/PV","EV/AC","BAC/PV"], answer: 0 },
        { question: "68. BAC stands for:", options: ["Budget at Completion","Balance at Closure","Base Actual Cost","Budget Assigned Cost"], answer: 0 },
        { question: "69. EAC is used to:", options: ["Measure quality","Forecast total cost","Calculate risk","Reduce scope"], answer: 1 },
        { question: "70. If CPI < 1 project is:", options: ["Under budget","On schedule","Over budget","Ahead of plan"], answer: 2 },
    ],
    // Topic 7: Scheduling, Cost & Risk Management
    [
        { question: "71. A risk is:", options: ["Certain problem","Uncertain event","Completed task","Fixed issue"], answer: 1 },
        { question: "72. Risk Register documents:", options: ["Budget changes","Identified risks","HR policies","Coding errors"], answer: 1 },
        { question: "73. Risk Avoidance:", options: ["Reduces impact","Eliminates risk","Transfers risk","Ignores risk"], answer: 1 },
        { question: "74. Risk Mitigation:", options: ["Eliminates scope","Reduces probability or impact","Transfers risk","Accepts risk"], answer: 1 },
        { question: "75. Risk Transfer means:", options: ["Ignore risk","Shift risk to third party","Eliminate scope","Reduce schedule"], answer: 1 },
        { question: "76. Quality Planning defines:", options: ["Coding standards only","Quality standards","Risk matrix","HR structure"], answer: 1 },
        { question: "77. Quality Assurance focuses on:", options: ["Finding defects","Preventing defects","Budgeting","Scheduling"], answer: 1 },
        { question: "78. Quality Control focuses on:", options: ["Prevention","Detection of defects","HR management","Procurement"], answer: 1 },
        { question: "79. Control charts used to:", options: ["Schedule tasks","Monitor process stability","Assign roles","Track risk"], answer: 1 },
        { question: "80. Six Sigma aims to:", options: ["Increase cost","Reduce variation","Delay schedule","Increase scope"], answer: 1 },
    ],
    // Topic 8: Quality & HR Management
    [
        { question: "81. RACI matrix defines:", options: ["Budget","Responsibility assignment","Risk","Scope"], answer: 1 },
        { question: "82. Team development improves:", options: ["Conflict","Performance","Risk","Budget"], answer: 1 },
        { question: "83. Conflict resolution is a:", options: ["Technical skill","Leadership skill","Coding method","Cost strategy"], answer: 1 },
        { question: "84. Maslow theory relates to:", options: ["Risk","Budget","Motivation","Scope"], answer: 2 },
        { question: "85. Transformational leadership:", options: ["Controls strictly","Inspires team","Avoids communication","Reduces scope"], answer: 1 },
        { question: "86. Communication plan defines:", options: ["Risk response","Information flow","Scope baseline","Cost formula"], answer: 1 },
        { question: "87. Fixed-price contract provides:", options: ["Variable cost","Stable cost","Unlimited cost","Flexible scope"], answer: 1 },
        { question: "88. Cost-plus contract:", options: ["Fixed payment","Variable payment","No payment","Risk elimination"], answer: 1 },
        { question: "89. Vendor selection based on:", options: ["Random choice","Evaluation criteria","Friendship","Location only"], answer: 1 },
        { question: "90. Procurement closes with:", options: ["Coding","Contract closure","Risk transfer","Budget freeze"], answer: 1 },
    ],
    // Topic 9: Governance, Strategy & Project Closure
    [
        { question: "91. Portfolio management ensures:", options: ["Code quality","Strategic alignment","HR planning","Testing"], answer: 1 },
        { question: "92. A Program is:", options: ["Single task","Group of related projects","Daily operation","Risk plan"], answer: 1 },
        { question: "93. PMO stands for:", options: ["Project Management Office","Program Monitoring Organization","Project Marketing Office","Performance Management Office"], answer: 0 },
        { question: "94. Change management controls:", options: ["Budget","Scope","Coding","Testing"], answer: 1 },
        { question: "95. Earned Value used to:", options: ["Monitor performance","Assign staff","Design UML","Reduce risk"], answer: 0 },
        { question: "96. KPI stands for:", options: ["Key Process Index","Key Performance Indicator","Knowledge Performance Insight","Key Planning Input"], answer: 1 },
        { question: "97. SWOT analyzes:", options: ["Cost","Strategy","Testing","Scheduling"], answer: 1 },
        { question: "98. Feasibility study evaluates:", options: ["Coding style","Project viability","Risk transfer","HR conflict"], answer: 1 },
        { question: "99. Business case used to:", options: ["Assign developers","Justify project","Test software","Monitor risk"], answer: 1 },
        { question: "100. Lessons learned documented during:", options: ["Initiation","Planning","Execution","Closing"], answer: 3 },
    ]

    
];
// ==========================
// State
// ==========================
let currentPart = -1;
let currentQuestion = 0;
let partScore = 0;

// ==========================
// Show quiz home
// ==========================
function showHome() {
    currentPart = -1;
    const container = document.getElementById("quizContainer");
    container.innerHTML = `<h3>Select a Topic to Start the Quiz</h3>
        <div style="display:flex; flex-wrap:wrap; gap:15px; margin-top:15px;">
            ${[
                "Software Engineering Fundamentals",
                "Requirements Engineering",
                "UML & Software Design",
                "Software Architecture & Design Patterns",
                "Software Testing & Quality Assurance",
                "DevOps & Modern Practices",
                "Project Fundamentals & Scope Management",
                "Scheduling, Cost & Risk Management",
                "Quality & Human Resource Management",
                "Governance, Strategy & Project Closure"
            ].map((title, idx) =>
                `<button onclick="startPart(${idx})" style="padding:12px 25px; font-size:14px; cursor:pointer; border-radius:6px; border:none; background:#0f4c81; color:white; transition:0.3s;">${idx+1}. ${title}</button>`
            ).join('')}
        </div>`;
}

// ==========================
// Start a quiz part
// ==========================
function startPart(partIndex) {
    currentPart = partIndex;
    currentQuestion = 0;
    partScore = 0;
    loadQuestion();
}

// ==========================
// Load a question
// ==========================
function loadQuestion() {
    const container = document.getElementById("quizContainer");
    const q = quizData[currentPart][currentQuestion];

    container.innerHTML = `
        <h3>Part ${currentPart+1}: Question ${currentQuestion+1} of 10</h3>
        <h4 style="margin:15px 0;">${q.question}</h4>
        <div style="display:flex; flex-direction:column; gap:10px;">
            ${q.options.map((opt, i) =>
                `<button class="optionBtn" onclick="checkAnswer(${i})" style="padding:10px; font-size:14px; border-radius:5px; cursor:pointer; border:none; background:#ddd; transition:0.2s;">${opt}</button>`
            ).join('')}
        </div>
    `;
}

// ==========================
// Check answer
// ==========================
function checkAnswer(selectedIndex) {
    const container = document.getElementById("quizContainer");
    const q = quizData[currentPart][currentQuestion];
    const buttons = container.querySelectorAll(".optionBtn");

    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);

    // Highlight correct and wrong
    buttons[q.answer].style.background = "#4CAF50"; // correct = green
    if (selectedIndex !== q.answer) buttons[selectedIndex].style.background = "#f44336"; // wrong = red

    // Update score
    if (selectedIndex === q.answer) partScore++;

    // Move to next question after 1s
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData[currentPart].length) loadQuestion();
        else showPartResult();
    }, 1000);
}

// ==========================
// Show part result
// ==========================
function showPartResult() {
    const container = document.getElementById("quizContainer");
    container.innerHTML = `
        <h2>Part ${currentPart+1} Result</h2>
        <p style="font-size:18px; margin:15px 0;">You scored <strong>${partScore} / 10</strong></p>
        <button onclick="showHome()" style="padding:12px 25px; font-size:14px; cursor:pointer; border-radius:6px; border:none; background:#0f4c81; color:white; transition:0.3s;">Back to Quiz Home</button>
    `;
}

// ==========================
// Initialize
// ==========================
document.addEventListener("DOMContentLoaded", showHome);
// Scroll animation
const faders = document.querySelectorAll("section");

const appearOptions = {
    threshold: 0.2
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(section => {
    section.classList.add("fade-in");
    appearOnScroll.observe(section);
});
function toggleChat() {
    const chatBox = document.getElementById("chatBox");
    chatBox.style.display = chatBox.style.display === "flex" ? "none" : "flex";
}


/* ================= CLICK SPEED GAME ================= */

let clickCount = 0;
let clickGameActive = false;

function startClickGame() {
    clickCount = 0;
    clickGameActive = true;
    document.getElementById("clickScore").innerText = "0";

    setTimeout(() => {
        clickGameActive = false;
        alert("Time's up! Score: " + clickCount);
    }, 10000);
}

function click() {
    if (!clickGameActive) return;
    clickCount++;
    document.getElementById("clickScore").innerText = clickCount;
}
/* ================= MOBILE MENU ================= */

const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


