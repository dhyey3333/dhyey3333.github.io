import React from "react";
import nightshift from '../assets/images/nightshift.jpg';
import conceptai from '../assets/images/conceptai.jpg';
import privagent from '../assets/images/privagent.jpg';
import threat from '../assets/images/threat.jpg';
import fraud from '../assets/images/fraud.jpg';
import routera from '../assets/images/routera.jpg';
import '../assets/styles/Project.scss';

type ProjectItem = { title: string; image: string; link?: string; alt: string; text: string; tags: string;
    links?: { href: string; label: string }[] };

// Every number here is a measured result from the project's own benchmark, or a prize actually won.
const projects: ProjectItem[] = [
    {
        title: "ROUTERA: Agentic AI for Perishable Exports",
        image: routera,
        link: "https://github.com/dhyey3333/routera",
        alt: "ROUTERA's control room: a confirmed road closure, the affected containers on a live map and a plan waiting for approval",
        text: "1st Runner-up and ₹50,000 at SAP Hackfest 2026, a national-level hackathon, with team Code Catalyst. When a road, port, market or tariff breaks, ROUTERA re-plans every affected container of grapes, mangoes, onions and other perishables by the shelf life left on arrival, what each market pays and how much it can take before its price drops. Runs on SAP BTP with five live feeds (weather, UN/EU disaster alerts, TomTom traffic, news, ships); a person approves every move, from the control room or Telegram, and each decision goes into a tamper-evident log.",
        tags: "Python · FastAPI · SAP BTP · Leaflet · GSAP",
    },
    {
        title: "Nightshift QA: AI Regression Testing Platform",
        image: nightshift,
        link: "https://nightshift-qa.github.io",
        alt: "Nightshift QA run page: a test failed because a practice shop's grand total was $123.13 instead of $23.13",
        text: "An AI tester that runs plain-English test cases in a real browser. A judge model must quote proof from the page for every result, which gave 0 false passes in ~400 benchmark runs. It caught 23/23 planted bugs and judged 28/28 public practice sites correctly. Live multi-tenant web app with nightly runs and client reports. Its testing method is also a free agent skill on the Agensi marketplace, so other AI agents with a browser can test sites the same way.",
        links: [{ href: "https://agensi.io/skills/qa", label: "Get the free skill on Agensi" }],
        tags: "Python · Playwright · Vision-language models · SQLite",
    },
    {
        title: "ConceptAI: An AI Teacher on a Live Whiteboard",
        image: conceptai,
        link: "https://github.com/dhyey3333/conceptai",
        alt: "ConceptAI teaching binary search in Python on a whiteboard, with the code and its real output",
        text: "Teaches any topic on a live whiteboard: the teacher speaks while it draws diagrams, equations, arrays, trees and code. A second model fact-checks every part, and a Python service checks the maths exactly (SymPy) and actually runs the code on the board, so the output shown is real. Runs on free models only (Gemini, then Groq, then a local Ollama model) and can teach every page of an uploaded PDF, with OCR for scans.",
        tags: "Next.js · TypeScript · Python · FastAPI · SymPy",
    },
    {
        title: "PrivAgent: On-Device Privacy for AI Browser Agents",
        image: privagent,
        link: "https://github.com/dhyey3333/On-device-browser-agent-for-information-security",
        alt: "PrivAgent's panel listing personal data it redacted on-device",
        text: "Built for a Smart India Hackathon problem statement from ISRO. A Chrome/Firefox extension that blacks out passwords, Aadhaar/PAN, cards, emails and faces on your device before an AI agent sees the page: precision 1.00 / recall 0.98, and 0.96 / 0.94 on blind test pages.",
        tags: "TypeScript · ONNX Runtime Web · YOLO · FastAPI",
    },
    {
        title: "Threat Detection System using AI/ML",
        image: threat,
        link: "https://github.com/Argonyx-26/T1-TechPoint",
        alt: "Threat detection dashboard with a live feed, a restricted zone and an alert",
        text: "Built with my team at the Argonyx hackathon. Real-time multi-camera CCTV system with ranked alerts for weapons, fights, falls and intrusions. Weapon detector at precision 0.86 / mAP50 0.83, fight classifier at AUC 0.86; benchmarked on 56 real surveillance clips; 4 cameras at ~8 fps on an RTX 3050.",
        tags: "Python · YOLOv8 · CLIP · OpenCV · FastAPI",
    },
    {
        title: "Credit Card Fraud Detection",
        image: fraud,
        link: "https://github.com/dhyey3333/credit-card-fraud-detection",
        alt: "The fraud detection dashboard: fraud count, rate and distribution for an uploaded set of transactions",
        text: "Logistic regression and a neural network on 284,807 real card transactions, of which only 0.17% are fraud. On a held-out test set the logistic regression catches 92% of frauds (ROC-AUC 0.97) and the neural network reaches 0.82 precision. A Streamlit dashboard scores uploaded CSVs of transactions, with a confusion matrix and a PDF report.",
        tags: "Python · Scikit-learn · TensorFlow · Streamlit",
    },
];

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Projects</h1>
        <div className="projects-grid">
            {projects.map((project) => (
                <div className="project" key={project.title}>
                    {/* Only projects with something public to open are links. */}
                    {project.link ? <>
                        <a href={project.link} target="_blank" rel="noreferrer"><img src={project.image} className="zoom" alt={project.alt} width="100%"/></a>
                        <a href={project.link} target="_blank" rel="noreferrer"><h2>{project.title}</h2></a>
                    </> : <>
                        <img src={project.image} alt={project.alt} width="100%"/>
                        <h2>{project.title}</h2>
                    </>}
                    <p>{project.text}</p>
                    {project.links && <p className="project-links">{project.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                    ))}</p>}
                    <p className="project-tags">{project.tags}</p>
                </div>
            ))}
        </div>
    </div>
    );
}

export default Project;
