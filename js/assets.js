
/* ==========================================
   AAQUIF.DEV
   PROFESSIONAL ASSET INTEGRATION
   ========================================== */

(() => {

    "use strict";

    const assets = {

        resume: "assets/resume.pdf",

        certificates: [

            {
                title: "Summer Training & Internship 2026",
                file: "assets/certificates/denvey-edugrow.pdf"
            },

            {
                title: "Careers360 Campus Ambassador",
                file: "assets/certificates/careers360.pdf"
            },

            {
                title: "9th Annual Youth Internet Governance Forum India",
                file: "assets/certificates/yigfi.pdf"
            },

            {
                title: "AquaSense Hackathon 2026",
                file: "assets/certificates/aquasense.pdf"
            }
        ],

        projects: [

            {
                selector: ".craftery-art",
                image: "assets/projects/craftery.webp",
                alt: "Screenshot of the Craftery café website",
                live: ""
            },

            {
                selector: ".infra-art",
                image: "assets/projects/infra-reach.webp",
                alt: "Screenshot of the Infra Reach website prototype",
                live: ""
            },

            {
                selector: ".portfolio-art",
                image: "assets/projects/portfolio.webp",
                alt: "Screenshot of the interactive portfolio",
                live: "index.html"
            }
        ]
    };

    /* Check whether an asset exists */

    async function exists(path) {

        try {

            const response = await fetch(path, {
                method: "HEAD",
                cache: "no-cache"
            });

            return response.ok;

        } catch {

            return false;
        }
    }

    /* Create accessible links */

    function createLink(text, url, className) {

        const link = document.createElement("a");

        link.textContent = text;

        link.href = url;

        link.className = className;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        return link;
    }

    /* Add résumé buttons */

    async function addResume() {

        const available = await exists(
            assets.resume
        );

        if (!available) return;

        const actions =
            document.querySelector(".hero .actions");

        if (actions) {

            const view = createLink(

                "View résumé ↗",

                assets.resume,

                "btn btn-primary"
            );

            const download = createLink(

                "Download résumé ↓",

                assets.resume,

                "btn btn-secondary"
            );

            download.removeAttribute("target");

            download.download =
                "Md-Aaquif-Ansari-Resume.pdf";

            actions.prepend(download);

            actions.prepend(view);
        }

        const landingActions =
            document.querySelector(".landing-actions");

        if (landingActions) {

            const link = createLink(

                "View résumé ↗",

                assets.resume,

                "button button-secondary"
            );

            landingActions.append(link);
        }
    }

    /* Add certificate document links */

    async function addCertificates() {

        const cards = document.querySelectorAll(
            ".certificate"
        );

        for (const card of cards) {

            const heading = card.querySelector("h3");

            if (!heading) continue;

            const title = heading.textContent
                .replace(/\s+/g, " ")
                .trim()
                .toLowerCase();

            const certificate =
                assets.certificates.find(item =>

                    title.includes(
                        item.title.toLowerCase()
                    )
                );

            if (!certificate) continue;

            if (!(await exists(certificate.file))) {

                continue;
            }

            const actions =
                document.createElement("div");

            actions.style.marginTop = "20px";

            actions.append(

                createLink(

                    "View certificate ↗",

                    certificate.file,

                    "btn btn-secondary"
                )
            );

            card.append(actions);
        }
    }

    /* Add actual project screenshots */

    function addProjectImages() {

        assets.projects.forEach(project => {

            const art = document.querySelector(
                project.selector
            );

            if (!art) return;

            const image = new Image();

            image.alt = project.alt;

            image.loading = "lazy";

            image.style.width = "100%";

            image.style.height = "100%";

            image.style.objectFit = "cover";

            image.style.display = "block";

            image.addEventListener("load", () => {

                art.replaceChildren(image);

                art.style.padding = "0";

                art.style.minHeight = "0";

                art.style.aspectRatio = "16 / 10";

                art.classList.add("real-project-image");
            });

            image.src = project.image;

            /* Add live project link when supplied */

            if (project.live &&
                project.selector !== ".portfolio-art") {

                const content =
                    art.parentElement.querySelector(
                        ".project-content"
                    );

                if (content) {

                    content.append(

                        createLink(

                            "Visit live website ↗",

                            project.live,

                            "project-link"
                        )
                    );
                }
            }
        });
    }

    /* Add quick recruiter overview */

    function addRecruiterOverview() {

        const hero = document.querySelector(".hero");

        if (!hero) return;

        const overview = document.createElement("div");

        overview.className = "recruiter-overview";

        overview.innerHTML = `

            <div class="eyebrow">
                QUICK RECRUITER OVERVIEW
            </div>

            <h2>My profile at a glance.</h2>

            <div class="recruiter-grid">

                <div>
                    <small>EDUCATION</small>
                    <strong>B.Tech CSE</strong>
                    <p>Royal Global University</p>
                </div>

                <div>
                    <small>GRADUATION</small>
                    <strong>2029</strong>
                    <p>Undergraduate student</p>
                </div>

                <div>
                    <small>INTERESTS</small>
                    <strong>Software Engineering</strong>
                    <p>Web, backend and FinTech</p>
                </div>

                <div>
                    <small>OPPORTUNITIES</small>
                    <strong>Open to internships</strong>
                    <p>Learning and collaboration</p>
                </div>

            </div>
        `;

        hero.after(overview);
    }

    /* Additional styling */

    function addStyles() {

        const style = document.createElement("style");

        style.textContent = `

            .real-project-image::before,
            .real-project-image::after {
                display: none !important;
            }

            .recruiter-overview {
                border: 1px solid #29292e;
                border-radius: 16px;
                background: #101012;
                padding: 30px;
                margin: 0 0 25px;
            }

            .recruiter-overview h2 {
                font-family: 'Space Grotesk', sans-serif;
                font-weight: 400;
                font-size: 30px;
                letter-spacing: -1px;
            }

            .recruiter-grid {
                display: grid;
                grid-template-columns:
                    repeat(4, minmax(0, 1fr));
                gap: 20px;
            }

            .recruiter-grid small {
                display: block;
                font-size: 9px;
                letter-spacing: 2px;
                color: #a2a2ad;
                margin-bottom: 12px;
            }

            .recruiter-grid strong {
                display: block;
                font-size: 15px;
                font-weight: 500;
            }

            .recruiter-grid p {
                color: #a2a2ad;
                font-size: 12px;
                line-height: 1.7;
            }

            @media (max-width: 850px) {

                .recruiter-grid {
                    grid-template-columns:
                        repeat(2, minmax(0, 1fr));
                }
            }

            @media (max-width: 400px) {

                .recruiter-grid {
                    grid-template-columns: 1fr;
                }

                .recruiter-overview {
                    padding: 20px;
                }
            }

            @media print {

                .recruiter-overview {
                    background: white;
                    color: black;
                    border-color: #ddd;
                }
            }
        `;

        document.head.append(style);
    }

    /* Initialize */

    function initialize() {

        addStyles();

        addResume();

        addCertificates();

        addProjectImages();

        addRecruiterOverview();
    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialize
        );

    } else {

        initialize();
    }

})();
