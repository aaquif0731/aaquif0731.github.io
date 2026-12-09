
/* ==========================================
   AAQUIF.DEV
   INTERACTIVE PORTFOLIO APPLICATION
   ========================================== */

(() => {

    "use strict";

    /* 01 — Professional Information Database */

    const topics = {

        about: {

            number: "01",

            label: "ABOUT ME",

            title: "The person behind the code.",

            content: `
                <p>
                    Hi, I'm <strong>Md Aaquif Ansari</strong>,
                    a Computer Science and Engineering student
                    based in Guwahati, India.
                </p>

                <p>
                    I'm curious about how technology works
                    and how it can be used to solve meaningful
                    real-world problems.
                </p>

                <p>
                    My interests include software engineering,
                    web and application development,
                    entrepreneurship, infrastructure and
                    financial technology.
                </p>

                <p>
                    I believe in learning through building,
                    experimenting and continuously improving.
                </p>
            `,

            narration: `
                Hi, I'm Aaquif Ansari.
                I'm a Computer Science and Engineering student
                based in Guwahati, India.

                I'm curious about how technology works
                and how it can solve real-world problems.

                My interests include software engineering,
                application development, entrepreneurship,
                infrastructure and financial technology.

                I believe in learning through building,
                experimenting and continuously improving.
            `
        },

        education: {

            number: "02",

            label: "EDUCATION",

            title: "My academic journey.",

            content: `
                <p>
                    <strong>
                        The Assam Royal Global University
                    </strong><br>
                    B.Tech in Computer Science and Engineering<br>
                    2025 – 2029
                </p>

                <p>
                    Currently pursuing my undergraduate degree,
                    developing foundations in programming,
                    computer architecture, data structures
                    and software engineering.
                </p>

                <p>
                    <strong>B. Borooah College</strong><br>
                    Higher Secondary — Science<br>
                    2022 – 2024
                </p>

                <p>
                    <strong>Blue Bell School</strong><br>
                    School Education<br>
                    2008 – 2022
                </p>
            `,

            narration: `
                I'm currently pursuing a Bachelor of Technology
                in Computer Science and Engineering at
                The Assam Royal Global University,
                from 2025 to 2029.

                My academic journey focuses on building
                a strong foundation in programming,
                computer science and software engineering.

                Before university, I completed my higher
                secondary education in Science at
                B. Borooah College and my schooling
                at Blue Bell School.
            `
        },

        experience: {

            number: "03",

            label: "EXPERIENCE",

            title: "Learning beyond the classroom.",

            content: `
                <p>
                    <strong>Denvey EduGrow</strong><br>
                    Full Stack Development —
                    Summer Training and Internship, 2026
                </p>

                <p>
                    Completed a 30-day programme involving
                    instructor-led training, practical labs,
                    assignments, assessments and project work.
                </p>

                <p>
                    <strong>
                        Entrepreneurship Development Cell
                    </strong><br>
                    Executive Member — August 2026 to Present
                </p>

                <p>
                    Contributing to entrepreneurship activities,
                    event planning, workshops, competitions
                    and student engagement.
                </p>

                <p>
                    <strong>Careers360</strong><br>
                    Campus Ambassador Programme, 2026
                </p>
            `,

            narration: `
                My learning extends beyond the classroom.

                I completed a thirty-day full-stack development
                summer training and internship programme
                with Denvey EduGrow in 2026.

                I'm also an Executive Member of my university's
                Entrepreneurship Development Cell,
                contributing to events, workshops
                and student engagement.

                Additionally, I participated in the
                Careers360 Campus Ambassador programme.

                These experiences have helped me develop
                practical exposure, communication
                and collaboration skills.
            `
        },

        skills: {

            number: "04",

            label: "TECHNICAL SKILLS",

            title: "Building my technical foundation.",

            content: `
                <p>
                    <strong>Programming Foundations</strong><br>
                    C, C++, Python fundamentals,
                    problem-solving and programming logic.
                </p>

                <p>
                    <strong>Web Development</strong><br>
                    HTML, CSS, JavaScript and foundational
                    full-stack development concepts.
                </p>

                <p>
                    <strong>Computer Science</strong><br>
                    Data structures, algorithms,
                    computer organization and architecture.
                </p>

                <p>
                    <strong>Currently Exploring</strong><br>
                    Backend development, APIs, databases,
                    cloud infrastructure, servers,
                    application development and Git.
                </p>

                <p>
                    I'm continuously developing these skills
                    through academic work and personal projects.
                </p>
            `,

            narration: `
                I'm developing my technical foundation
                in C, C++, Python and programming fundamentals.

                My web development exposure includes
                HTML, CSS, JavaScript and foundational
                full-stack development concepts.

                I'm also studying data structures,
                algorithms and computer architecture.

                Currently, I'm exploring backend development,
                databases, APIs, servers, cloud infrastructure
                and application development.

                My goal is to develop practical engineering
                skills through consistent hands-on learning.
            `
        },

        projects: {

            number: "05",

            label: "PROJECTS",

            title: "Turning ideas into reality.",

            content: `
                <p>
                    <strong>01 — Craftery</strong><br>
                    Local Café Website
                </p>

                <p>
                    A website created for a local café
                    in Guwahati, exploring digital presentation,
                    web design and business requirements.
                </p>

                <p>
                    <strong>02 — Infra Reach</strong><br>
                    Early-Stage Mobility Concept
                </p>

                <p>
                    An entrepreneurial idea exploring
                    mobility and accessibility challenges,
                    supported by an initial website prototype.
                </p>

                <p>
                    <strong>03 — AAQUIF.DEV</strong><br>
                    Interactive Digital Portfolio
                </p>

                <p>
                    An immersive portfolio combining
                    particle graphics, interactive navigation,
                    synthetic narration and accessible
                    professional information.
                </p>

                <p>
                    <a href="https://github.com/aaquif0731"
                       target="_blank"
                       rel="noopener noreferrer">
                        Explore my GitHub repositories ↗
                    </a>
                </p>
            `,

            narration: `
                I enjoy exploring ideas through projects.

                Craftery is a website created for a local
                café in Guwahati, giving me exposure to
                web design and business requirements.

                Infra Reach is an early-stage entrepreneurial
                concept focused on mobility and accessibility,
                supported by an initial website prototype.

                And the website you're exploring right now
                is my interactive digital portfolio.

                It combines particle graphics, synthetic
                narration and accessible professional navigation.

                You can explore my GitHub profile
                to follow my development journey.
            `
        },

        certifications: {

            number: "06",

            label: "CERTIFICATIONS",

            title: "Learning is a continuous journey.",

            content: `
                <p>
                    <strong>
                        Summer Training and Internship — 2026
                    </strong><br>
                    Full Stack Development<br>
                    Denvey EduGrow
                </p>

                <p>
                    <strong>AquaSense Hackathon — 2026</strong><br>
                    Participation
                </p>

                <p>
                    <strong>
                        Careers360 Campus Ambassador Programme
                    </strong><br>
                    Participation Certificate
                </p>

                <p>
                    <strong>
                        9th Annual Youth Internet
                        Governance Forum India
                    </strong><br>
                    Participation
                </p>

                <p>
                    These experiences reflect my interest
                    in technology, collaboration,
                    entrepreneurship and continuous learning.
                </p>
            `,

            narration: `
                I actively look for opportunities
                to learn outside my academic curriculum.

                My credentials include full-stack development
                summer training and internship
                with Denvey EduGrow.

                I've also participated in the AquaSense
                Hackathon, the Careers360 Campus Ambassador
                programme and the ninth annual Youth
                Internet Governance Forum India.

                I see these experiences as opportunities
                to learn, collaborate and broaden
                my understanding of technology.
            `
        },

        entrepreneurship: {

            number: "07",

            label: "ENTREPRENEURSHIP",

            title: "Ideas with purpose.",

            content: `
                <p>
                    <strong>Infra Reach</strong><br>
                    Early-Stage Entrepreneurial Initiative
                </p>

                <p>
                    Infra Reach explores ideas related
                    to mobility, accessibility and
                    real-world infrastructure challenges.
                </p>

                <p>
                    The initiative is currently at the
                    concept and initial website prototype stage.
                </p>

                <p>
                    My interest in entrepreneurship is
                    also supported by my involvement in
                    the Entrepreneurship Development Cell
                    at The Assam Royal Global University.
                </p>

                <p>
                    I want to understand how technology,
                    business and innovation can work
                    together to create meaningful solutions.
                </p>
            `,

            narration: `
                I'm interested in the intersection
                of technology and entrepreneurship.

                Infra Reach is an early-stage initiative
                exploring mobility, accessibility
                and infrastructure challenges.

                It is currently at the concept
                and initial website prototype stage.

                Through my involvement in the university's
                Entrepreneurship Development Cell,
                I'm also learning about innovation,
                collaboration and business development.

                I want to understand how ideas can
                become meaningful real-world solutions.
            `
        },

        ambitions: {

            number: "08",

            label: "CAREER AMBITIONS",

            title: "Engineering the future.",

            content: `
                <p>
                    My goal is to become a capable
                    software engineer with a strong
                    understanding of how technology
                    is designed, developed and deployed.
                </p>

                <p>
                    <strong>Areas of interest:</strong>
                </p>

                <ul>
                    <li>Software engineering</li>
                    <li>Web and application development</li>
                    <li>Backend systems and APIs</li>
                    <li>Cloud infrastructure and servers</li>
                    <li>Financial technology</li>
                    <li>Quantitative engineering</li>
                    <li>Technology entrepreneurship</li>
                </ul>

                <p>
                    I'm open to internships, mentorship
                    and practical learning opportunities
                    that help me develop professional
                    engineering experience.
                </p>
            `,

            narration: `
                My long-term goal is to become
                a capable software engineer.

                I'm particularly interested in web
                and application development,
                backend systems, cloud infrastructure,
                financial technology and quantitative
                engineering.

                I also want to explore how technology
                and entrepreneurship can work together.

                At this stage of my journey,
                I'm looking for internships,
                mentorship and hands-on learning
                opportunities that help me grow
                as an engineer.
            `
        },

        contact: {

            number: "09",

            label: "CONTACT",

            title: "Let's build something meaningful.",

            content: `
                <p>
                    I'm open to internship opportunities,
                    collaborations, mentorship and
                    professional connections.
                </p>

                <p>
                    <strong>Email</strong><br>

                    <a href="mailto:aaquif0731@gmail.com">
                        aaquif0731@gmail.com
                    </a>
                </p>

                <p>
                    <strong>LinkedIn</strong><br>

                    <a href="https://www.linkedin.com/in/mdaaquifansari"
                       target="_blank"
                       rel="noopener noreferrer">
                        Connect with me ↗
                    </a>
                </p>

                <p>
                    <strong>GitHub</strong><br>

                    <a href="https://github.com/aaquif0731"
                       target="_blank"
                       rel="noopener noreferrer">
                        Explore my work ↗
                    </a>
                </p>

                <p>
                    <strong>Location</strong><br>
                    Guwahati, Assam, India
                </p>
            `,

            narration: `
                Thank you for exploring my portfolio.

                I'm open to internship opportunities,
                collaborations, mentorship
                and professional connections.

                You can reach me through email,
                LinkedIn or GitHub using the links
                displayed on this page.

                I look forward to connecting with you
                and exploring new opportunities together.
            `
        }
    };

    /* 02 — Application State */

    let activeTopic = "about";

    let elements = {};

    /* 03 — Stop Current Audio */

    function stopAudio() {

        window.VoiceEngine?.stop();
    }

    /* 04 — Load Professional Topic */

    function selectTopic(key, updateURL = true) {

        const topic = topics[key];

        if (!topic) return;

        activeTopic = key;

        stopAudio();

        elements.topicLabel.textContent =

            `${topic.number} / ${topic.label}`;

        elements.topicTitle.textContent =

            topic.title;

        elements.topicContent.innerHTML =

            topic.content;

        /* Restart content animation */

        elements.topicContent.classList.remove(
            "refresh"
        );

        void elements.topicContent.offsetWidth;

        elements.topicContent.classList.add(
            "refresh"
        );

        /* Update active topic buttons */

        elements.topicButtons.forEach(button => {

            const selected =

                button.dataset.topic === key;

            button.classList.toggle(

                "active",

                selected
            );

            button.setAttribute(

                "aria-pressed",

                String(selected)
            );
        });

        /* Prepare optional narration */

        window.VoiceEngine?.setText(

            topic.narration
        );

        /* Update shareable URL */

        if (updateURL) {

            history.replaceState(

                null,

                "",

                `#${key}`
            );
        }
    }

    /* 05 — Open Interactive Experience */

    function openExperience(

        topic = activeTopic,

        updateURL = true

    ) {

        elements.landing.hidden = true;

        elements.experience.hidden = false;

        selectTopic(topic, updateURL);

        window.scrollTo({

            top: 0,

            behavior: "instant"
        });

        elements.topicTitle.focus({

            preventScroll: true
        });

        requestAnimationFrame(() => {

            window.ParticleEngine?.refresh();
        });
    }

    /* 06 — Return to Landing Page */

    function closeExperience(updateURL = true) {

        stopAudio();

        elements.experience.hidden = true;

        elements.landing.hidden = false;

        if (updateURL) {

            history.replaceState(

                null,

                "",

                window.location.pathname +

                window.location.search
            );
        }

        window.scrollTo({

            top: 0,

            behavior: "instant"
        });

        elements.exploreButton.focus({

            preventScroll: true
        });

        requestAnimationFrame(() => {

            window.ParticleEngine?.refresh();
        });
    }

    /* 07 — Direct Topic Links */

    function handleURL() {

        const hash =

            window.location.hash.slice(1);

        if (Object.hasOwn(topics, hash)) {

            openExperience(hash, false);

        } else if (!hash) {

            closeExperience(false);
        }
    }

    /* 08 — Keyboard Navigation */

    function handleKeyboard(event) {

        if (event.key === "Escape" &&

            !elements.experience.hidden) {

            closeExperience();

            return;
        }

        const target = event.target;

        if (

            target instanceof HTMLElement &&

            target.matches("[data-topic]")

        ) {

            const keys = [

                "ArrowRight",

                "ArrowLeft",

                "ArrowDown",

                "ArrowUp"
            ];

            if (!keys.includes(event.key)) {

                return;
            }

            event.preventDefault();

            const buttons =

                Array.from(elements.topicButtons);

            const currentIndex =

                buttons.indexOf(target);

            const direction =

                event.key === "ArrowRight" ||

                event.key === "ArrowDown"

                    ? 1

                    : -1;

            const nextIndex =

                (currentIndex + direction +

                buttons.length) %

                buttons.length;

            buttons[nextIndex].focus();
        }
    }

    /* 09 — Initialize Application */

    function initialize() {

        elements = {

            landing: document.getElementById(
                "landing"
            ),

            experience: document.getElementById(
                "experience"
            ),

            exploreButton: document.getElementById(
                "exploreButton"
            ),

            backButton: document.getElementById(
                "backButton"
            ),

            topicLabel: document.getElementById(
                "topicLabel"
            ),

            topicTitle: document.getElementById(
                "topicTitle"
            ),

            topicContent: document.getElementById(
                "topicContent"
            ),

            topicButtons: document.querySelectorAll(
                "[data-topic]"
            ),

            year: document.getElementById(
                "year"
            )
        };

        const required = [

            elements.landing,

            elements.experience,

            elements.exploreButton,

            elements.backButton,

            elements.topicLabel,

            elements.topicTitle,

            elements.topicContent
        ];

        if (required.some(item => !item)) {

            console.error(

                "Portfolio initialization failed."

            );

            return;
        }

        /* Make heading programmatically focusable */

        elements.topicTitle.setAttribute(

            "tabindex",

            "-1"
        );

        /* Update copyright year */

        if (elements.year) {

            elements.year.textContent =

                new Date().getFullYear();
        }

        /* Explore button */

        elements.exploreButton.addEventListener(

            "click",

            () => openExperience("about")
        );

        /* Back button */

        elements.backButton.addEventListener(

            "click",

            () => closeExperience()
        );

        /* Topic buttons */

        elements.topicButtons.forEach(button => {

            button.setAttribute(

                "aria-pressed",

                "false"
            );

            button.addEventListener(

                "click",

                () => {

                    selectTopic(button.dataset.topic);

                    elements.topicTitle.focus({

                        preventScroll: true
                    });

                    if (

                        window.matchMedia(

                            "(max-width: 760px)"

                        ).matches

                    ) {

                        elements.topicTitle.scrollIntoView({

                            behavior: window.matchMedia(

                                "(prefers-reduced-motion: reduce)"

                            ).matches

                                ? "auto"

                                : "smooth",

                            block: "start"
                        });
                    }
                }
            );
        });

        /* Keyboard shortcuts */

        document.addEventListener(

            "keydown",

            handleKeyboard
        );

        /* Handle URL changes */

        window.addEventListener(

            "hashchange",

            handleURL
        );

        /* Stop audio when page becomes hidden */

        document.addEventListener(

            "visibilitychange",

            () => {

                if (document.hidden) {

                    stopAudio();
                }
            }
        );

        /* Initial page state */

        const initialTopic =

            window.location.hash.slice(1);

        if (Object.hasOwn(topics, initialTopic)) {

            openExperience(initialTopic, false);

        } else {

            elements.landing.hidden = false;

            elements.experience.hidden = true;
        }

        console.info(

            "AAQUIF.DEV initialized successfully."

        );
    }

    /* 10 — Public Application Interface */

    window.PortfolioApp = {

        open(topic = "about") {

            openExperience(topic);
        },

        close() {

            closeExperience();
        },

        selectTopic,

        getActiveTopic() {

            return activeTopic;
        }
    };

    /* 11 — Start Application */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialize
        );

    } else {

        initialize();
    }

})();
