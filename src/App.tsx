import "./styles.css";

export default function App() {
  return (
    <>
      <header className="lab-header">
        <p className="university">Nour Alhussien</p>
        <h1>TrustSec AI Lab</h1>
        <p className="lab-description">
          We develop resilient AI models to detect, withstand, and mitigate
          emerging AI-driven cyber threats.
        </p>
        <nav className="lab-nav" aria-label="Page sections">
          <a href="#lab-content">Show All</a>
          <a href="#mission">Mission</a>
          <a href="#foundational-work">Foundational Work</a>
          <a href="#research-focus">Research Focus</a>
          <a href="#why-it-matters">Why It Matters</a>
          <a href="#collaboration">Collaboration</a>
          <a href="#education">Education</a>
          <a href="#lab-members">Our Lab Members</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="lab-content">
        <section id="mission" className="mission">
          <h2>Our Mission</h2>
          <p>
            We build AI models that can <strong>detect</strong>,{" "}
            <strong>withstand</strong>, and <strong>mitigate </strong>
            AI-driven cyber threats. Our research combines{" "}
            <strong style={{ textDecoration: "underline", color: "green" }}>
              AI and cybersecurity
            </strong>{" "}
            to improve the
            <strong> security</strong>, <strong>robustness</strong>, and{" "}
            <strong>trustworthiness</strong> of connected digital systems.
          </p>
        </section>
        <section id="foundational-work">
          <h2>Foundational Work</h2>
          <p>
            We use machine learning and deep learning to identify
            vulnerabilities and build defenses for AI systems.
          </p>
          <ul>
            <li>
              <strong>Large Language Models (LLMs)</strong> -Risks, attacks, and
              secure deployment.
            </li>
            <li>
              <strong>Network Security</strong> -threat detection across
              complex, distributed environments.
            </li>
            <li>
              <strong>Data Leakage</strong> -Preventing sensitive information
              exposure and model inversion.
            </li>
            <li>
              <strong>Adversarial AI</strong> -attacks, robustness analysis, and
              certified defenses.
            </li>
          </ul>
        </section>
        <section id="research-focus">
          <h2>Research Focus</h2>

          <ul>
            <li>
              <strong>AI Hallucination and Spatial Robustness </strong>
              -Improving multimodal AI's ability to estimate depth, understand
              scenes, and reduce hallucinated visual reasoning.
            </li>
            <li>
              <strong>Hyperbolic Space for LLM Hidden States </strong>
              -Studying LLM hidden states with hyperbolic geometry to detect
              jailbreaks, prompt injections, and adversarial behavior.
            </li>
            <li>
              <strong>Explainability and Piecewise-Linear Defenses </strong>
              -Using interpretable piecewise-linear models to build transparent
              and robust defenses for tabular AI systems.
            </li>
            <li>
              <strong>GraphRAG Poisoning </strong> -Detecting and defending
              against poisoned graph-based evidence that can mislead
              retrieval-augmented AI systems.
            </li>
          </ul>
          <figure className="research-photo">
            <img
              className="lab-photo"
              src="/trustsec-lab-room (1).jpg"
              alt="Students working at computers in a lab."
              width={1600}
              height={1067}
            />
            <figcaption>
              <strong>AI Security Research in Action</strong>
              <br />
              Student-centered research at the intersection of artificial
              intelligence, cybersecurity, and trustworthy systems.
            </figcaption>
          </figure>
        </section>
        <section id="why-it-matters">
          <h2>Why It Matters</h2>
          <p>
            AI powers decision-making in many fields by processing large amounts
            of fast-moving data. The TrustSec AI Lab works to keep these systems{" "}
            <strong>reliable, robust, and worthy of trust</strong> so they can
            continue to benefit society and support mission-critical operations.
          </p>
        </section>
        <section id="collaboration">
          <h2>Collaboration (CEHC &amp; Partners)</h2>
          <ul>
            <li>
              <strong>UAlbany Research Labs</strong>— We welcome opportunities
              to work with UAlbany research labs to:
              <ul>
                <li>
                  Use deep learning and transfer learning to curate data and
                  train models on data from multiple sources.
                </li>
                <li>
                  Improve privacy in health IoT systems through federated
                  learning and differential privacy.
                </li>
                <li>
                  Use behavioral analytics to detect cyber and physical threats
                  so teams can respond proactively.
                </li>
                <li>
                  Build systems that detect unusual activity to support red
                  teams working across interconnected systems.
                </li>
              </ul>
            </li>
            <li>
              <strong>Government agencies </strong>
              -Use machine learning to assess how vulnerable AI systems are to
              phishing attacks, especially during environmental and societal
              crises.
            </li>
            <li>
              <strong>Students </strong>
              -The lab welcomes undergraduate and graduate students with Python
              experience who want to explore current research in trustworthy AI
              and security.
            </li>
          </ul>
          <figure className="research-photo">
            <img
              className="lab-photo"
              src="/trustsec-lab-collaboration.jpg"
              alt="Two people viewing a laptop screen together in a lab."
              width={1600}
              height={1067}
            />
            <figcaption>
              <strong>Built Around Collaboration</strong>
              <br />
              TrustSec AI Lab welcomes work with UAlbany labs, CEHC
              collaborators, and interdisciplinary partners.
            </figcaption>
          </figure>
        </section>
        <section id="education">
          <h2>Potential Impact on Education</h2>
          <ul>
            <li>
              Introduce students to trustworthy AI, adversarial machine
              learning, and secure AI systems through practical examples from
              cybersecurity, large language models (LLMs), and multimodal AI.
            </li>
            <li>
              Teach students to evaluate AI model vulnerabilities, including
              evasion and poisoning attacks, prompt injection, jailbreaks, and
              failures caused by hallucinations.
            </li>
            <li>
              Help students learn to design, test, and validate robust AI
              defenses using certified robustness, uncertainty-aware detection,
              and explainable AI methods.
            </li>
            <li>
              Give students a chance to work on current research in LLM
              security, GraphRAG poisoning, spatial robustness in
              vision-language models, and interpretable AI for tabular data.
            </li>
            <li>
              Bring together researchers from different fields and partners from
              academia, government, and industry to work on cybersecurity,
              trustworthy AI, critical infrastructure protection, and AI tools
              that support decision-making.
            </li>
          </ul>
        </section>
        <section id="lab-members">
          <h2>Our Lab Members</h2>
          <ul>
            <li>
              <strong>Nour Alhussien </strong>
              -Assistant Professor, Department of Cybersecurity, UAlbany.
            </li>
            <li>
              <strong>Mohammad Tehabsim </strong>
              -Ph.D. student at UAlbany.
            </li>
            <li>
              <strong>Basel Alhousani </strong>
              -Ph.D. student at UAlbany.
            </li>
            <li>
              <strong>Nisha Gautam </strong>
              -Ph.D. student at UAlbany.
            </li>
            <li>
              <strong>Rubyat Tasnuva Hasan </strong>
              -Ph.D. student at UAlbany.
            </li>
            <li>
              <strong>Wajahat Hussain </strong>
              -Undergraduate cybersecurity student at UAlbany.
            </li>
          </ul>
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <ul>
            <li>
              <strong>Location </strong>
              -ETEC 310
            </li>
            <li>
              <strong>Email </strong>-
              <a href="mailto:nallhussien@albany.edu">nallhussien@albany.edu</a>
            </li>
          </ul>
        </section>
      </main>
      <button type="button" onClick={() => window.scrollTo(0, 0)}>
        Back to top
      </button>
    </>
  );
}
