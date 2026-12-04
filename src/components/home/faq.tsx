const questions = [
  [
    "Can you build the whole product?",
    "Yes. We plan it, design it, build it, and prepare the launch. You see what is included before we start.",
  ],
  [
    "Can you work on something we already have?",
    "Yes. We can read the code you have, join your team, or take one part of the work.",
  ],
  [
    "What do you build with?",
    "Websites, mobile apps, cloud systems, and AI tools. We choose the tools after we understand the job.",
  ],
  [
    "How much does it cost, and how long does it take?",
    "It depends on what is included. Tell us the goal and we write the scope and a price before you decide.",
  ],
  [
    "Will you stay after it is live?",
    "Yes, if you want us to. We can fix problems, build the next feature, or hand it to your team.",
  ],
];

export function Faq() {
  return (
    <section className="faq-section reveal" id="faq">
      <div className="rise">
        <p className="eyebrow">Before you start</p>
        <h2>
          What people
          <br />
          ask us.
        </h2>
        <p>
          Five short answers. If yours is different,{" "}
          <a href="/contact">tell us about the project.</a>
        </p>
      </div>
      <ul className="faq-list">
        {questions.map(([question, answer], index) => (
          <li key={question} className="rise" style={{ ["--i" as string]: index }}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
