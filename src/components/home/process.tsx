import { method } from "@/config/site";

export function Process({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return <section className="section" id="process">
    <div className="container">
      <div className="section-head center">
        <div><span className="eyebrow reveal">How we work</span><Heading className="h2 reveal">From idea to launch in <span className="gradient-text">four clear steps.</span></Heading>
          <p className="lead reveal">No black boxes. You always know what is being built, what it costs, and when it ships.</p></div>
      </div>
      <ol className="process">
        {method.map((step, i) => <li key={step.name} className="step reveal" style={{ ["--d" as string]: i }}>
          <span className="step-index">{step.index} · {step.name}</span>
          <h3>{step.title}</h3>
          <p>{step.line}</p>
          <span className="chip">{step.output}</span>
        </li>)}
      </ol>
    </div>
  </section>;
}
