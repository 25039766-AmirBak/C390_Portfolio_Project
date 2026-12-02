const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the view engine
app.set("view engine", "ejs");

// Tell Express where the EJS files are located
app.set("views", path.join(__dirname, "views"));

// Serve static files such as CSS, JavaScript and images
app.use(express.static(path.join(__dirname, "public")));

// Parse form submissions (we'll use this for the Contact page)
app.use(express.urlencoded({ extended: true }));

// ================= HOME PAGE =================

app.get("/", (req, res) => {
    res.render("index", {
        activePage: "home"
    });
});

// ================= ABOUT PAGE =================

app.get("/about", (req, res) => {
    res.render("about", { activePage: "about" });
});

// PROJECT DATA for portfolio

const projects = [
    {
        slug: "brainhack",
        title: "Phishing Story",
        category: "Competitions",
        description: "An educational point-and-click adventure game to inform users of scams & how to avoid them",
        technologies: ["CSS", "JavaScript", "Express"],
        images: {
            main: "/images/brainhack/phishing.png",
            overview: "/images/brainhack/phishing1.png",
            sec1: "/images/brainhack/phishing2.png",
            sec2: "/images/brainhack/phishing3.png"},
        githubURL: null,
        websiteURL: null,
        demoVideoURL: null,

        overview: "This project aims to provide a fun, engaging way for youth to become informed & avoid becoming victims of scams in the future.",

        role: "I was in charge of developing the 3rd scenario of the game, including story writing, coding & visuals (though I had assistance from other members for the design)",

        problem: "To help young Singaporeans actively fight online manipulation and build a more informed and caring online community.",

        solution: "We chose to develop a game, as it is more likely to catch the attention of youth than regular apps. In there, we encourage players to make decisions when put in a scam scenario and to report such incidents to help the community.",

        learning: "The most important thing I learnt was Time Management as I had to juggle my regular coursework with the competition & deal with the high pressure I faced for an extended period of time. I also learned many things in advance of my coursework, such as building wireframes, using Adobe Illustrator, EJS etc."
    },

    {
        slug: "software-app",
        title: "SkillSwap App",
        category: "Web Application",
        description: "An App to find people to conduct Skill Exchanges",
        technologies: ["JavaScript", "Express", "CSS", "SQL"],
        images: {
            main: "/images/software-app/skill.png",
            overview: "/images/software-app/skill1.png",
            sec1: "/images/software-app/skill2.png",
            sec2: "/images/software-app/skill3.png"},
        githubURL: "https://github.com/25039766-AmirBak/C237_CA2_Project",
        websiteURL: null,
        demoVideoURL: null,

        overview: "A Web Application designed to make Skill Exchanges more convenient.",

        role: "I was in charge of creating the badges page that users can earn while using the app, creating the SQL database schema & took over code integration in the 2nd half of our time working on the project",

        problem: "We wanted to ease the search for people with the necessary skills to learn from them. ",

        solution: "Our solution is to make every user profile explicitly state what skills they can teach, & what they seek to learn. These can be searched for by other users & clarified through a Chat function.",

        learning: "I learned how to add multiple conditional statements as well as how to implement SQL statements to ensure information is passed to a database."
    },

    {
        slug: "devops-nightmare",
        title: "SharePlate",
        category: "Web Application",
        description: "An application for the planning of meal donation, inventory & delivery to registered needy families", 
        technologies: ["React", "Javascript", "CSS", "Docker", "Ansible", "Kubernetes"],
        images: {
            main: "/images/devops-nightmare/nightmare.png",
            overview: "/images/devops-nightmare/nightmare1.png",
            sec1: "/images/devops-nightmare/nightmare2.png",
            sec2: "/images/devops-nightmare/nightmare3.png"},
        githubURL: "https://github.com/25039766-AmirBak/C270-DevOps-FinalProject",
        websiteURL: null,
        demoVideoURL: null,

        overview: "An application designed to help centralise the process of Food Donation & Delivery",

        role: "I was in charge of Authentication & Authorisation, hashing passwords & restricting user access based on roles. I created the Login, Register & Admin pages & afterward created Ansible files to automate the process of deploying Docker files",

        problem: "We needed to create a project that was both helpful to the community & could be used to apply DevOps practices. We were inspired by other meal sharing apps to do our own one",

        solution: "We chose to make the app 1 centralized platform where Donors, Recipients & Volunteers could organise, with pages specialised & restricted to each of their roles. Admins could keep track of site activity on their own page",

        learning: "I learned how to hash password well in advance of coursework, the use of many Secret Keys within a file & how to encrypt them. I learnt how to integrate Ansible into a CI/CD Pipeline & this was the project where I started getting used to Github."
    },

    {
        slug: "ai-essentials",
        title: "NewsLens Analyser",
        category: "Artificial Intelligence (AI)",
        description: "An AI chatbot to analyze & compare 1 or more news articles, providing a summary of key points, tone & bias analysis, as well as a comparison of the articles' perspectives.",
        technologies: ["BotPress", "n8n", "Github Pages", "HTML", "CSS"],
        images: {
            main: "/images/ai-essentials/ai.png",
            overview: "/images/ai-essentials/ai1.png",
            sec1: "/images/ai-essentials/ai2.png",
            sec2: "/images/ai-essentials/ai3.png"},
        githubURL: "https://github.com/25034408-Steffi/C240_FA_Bot",
        websiteURL:  "https://25039766-amirbak.github.io/C240_FA_Bot/",
        demoVideoURL: "https://www.youtube.com/watch?v=osJd1-CXBhU",

        overview: "An AI chatbot that analyses submitted news URLs, providing a summary of key points, comparing points between articles & scans for potential bias in the prvided articles.",

        role: "Designed & developed the website to guide & link users to the AI chatbot, as well as hosting it using Github Pages. Since there were 3 people working on the workflow already, my role there amounted to testing & providing feedback on how it could be improved, for example I suggested to collect user feedback & set options for one source or multiple sources.",

        problem: "Secondary & Tertiary School students often find it time-consuming to read through multiple news articles to find the key points, compare them & check for bias. We wanted to create a tool that would help students do this more efficiently.",

        solution: "An AI chatbot that can help analyse multiple news article URLs, & provide a summary of key points, tone/bias analysis, & compare points between articles. Helping students save time in their research. We even included a method to use t through a Telegram bot and even to submit feedback, which will be stored on an Excel file and trigger an email notification.",

        learning: "I put into practice skills I learned during my AI Essentials course, learning to explain the workflow and how to improve upon the workflow, adding more features, as well as learning how to use Github Pages to host a website."
    },
    {
        slug: "portfolio-website",
        title: "Amir's Portfolio Website",
        category: "Web Apps",
        description: "A personal portfolio website to showcase my projects, skills & experience",
        technologies: ["JavaScript", "EJS", "HTML", "CSS", "Render"],
        images: {
            main: "/images/ai-essentials/ai.png",
            overview: "/images/ai-essentials/ai1.png",
            sec1: "/images/ai-essentials/ai2.png",
            sec2: "/images/ai-essentials/ai3.png"},
        githubURL: "https://github.com/25034408-Steffi/C240_FA_Bot",
        websiteURL:  "https://25039766-amirbak.github.io/C240_FA_Bot/",
        demoVideoURL: "https://www.youtube.com/watch?v=osJd1-CXBhU",

        overview: "An AI chatbot that analyses submitted news URLs, providing a summary of key points, comparing points between articles & scans for potential bias in the prvided articles.",

        role: "Designed & developed the website to guide & link users to the AI chatbot, as well as hosting it using Github Pages. Since there were 3 people working on the workflow already, my role there amounted to testing & providing feedback on how it could be improved, for example I suggested to collect user feedback & set options for one source or multiple sources.",

        problem: "Secondary & Tertiary School students often find it time-consuming to read through multiple news articles to find the key points, compare them & check for bias. We wanted to create a tool that would help students do this more efficiently.",

        solution: "An AI chatbot that can help analyse multiple news article URLs, & provide a summary of key points, tone/bias analysis, & compare points between articles. Helping students save time in their research. We even included a method to use t through a Telegram bot and even to submit feedback, which will be stored on an Excel file and trigger an email notification.",

        learning: "I put into practice skills I learned during my AI Essentials course, learning to explain the workflow and how to improve upon the workflow, adding more features, as well as learning how to use Github Pages to host a website."
    }
];

const projectCategories = [
    { value: "Web Application", label: "Web Apps" },
    { value: "Competitions", label: "Competitions" },
    { value: "Mobile Apps", label: "Mobile Apps" },
    { value: "UI/UX Design", label: "UI/UX Design" },
    { value: "Artificial Intelligence (AI)", label: "Artificial Intelligence (AI)" }
];


// ============PORTFOLIO OVERVIEW ROUTE===========

app.get("/portfolio", (req, res) => {
    
    res.render("portfolio", {
        activePage: "portfolio",
        projects: projects,
        categories: projectCategories
    });
});


// ==========INDIVIDUAL PROJECT ROUTE===========

app.get("/projects/:slug", (req, res) => {

    const project = projects.find(
        p => p.slug === req.params.slug
    );

    if (!project) {
        return res.status(404).send("Project not found.");
    }

    res.render("project-detail", {
        activePage: "portfolio",
        project: project
    });

});

/* CONTACT PAGE */

app.get("/contact", (req, res) => {

    res.render("contact", {
        activePage: "contact",
        success: false,
        error: null
    });

});


/* HANDLE CONTACT FORM SUBMISSION */

app.post("/contact", (req, res) => {

    const { name, email, subject, message } = req.body;

    // Basic validation
    if (!name || !email || !subject || !message) {

        return res.status(400).render("contact", {
            activePage: "contact",
            success: false,
            error: "Please complete all fields."
        });

    }

    // For now, display submitted information in the terminal
    console.log("New Contact Message:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Subject:", subject);
    console.log("Message:", message);

    // Display success message
    res.render("contact", {
        activePage: "contact",
        success: true,
        error: null
    });

});

// ================= START SERVER =================

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});
