const reasons = [
  ["One team", "Design and engineering stay in the same conversation, from the brief to the release."],
  ["A scope you can follow", "We write down what is in, what is next, and what done looks like before we build."],
  ["Software you can own", "The code, the hosting, and the notes are yours when we hand it over."],
  ["After launch", "We can stay for fixes, the next feature, or a quiet handover to your own team."],
];

export function Reasons() {
  return (
    <section className="studio reveal">
      <div className="studio-head rise">
        <p>Why 7ARC</p>
        <h2>The whole build, in one place.</h2>
      </div>
      <ol className="spine">
        {reasons.map(([title, text], index) => (
          <li key={title} className="rise" style={{ ["--i" as string]: index + 1 }}>
            <span>0{index + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export const processSteps = [
  ["Discover", "Goals, users, the current system, and the constraint."],
  ["Plan", "Screens, architecture, and a delivery order."],
  ["Build", "Working software you can click while it is still being made."],
  ["Launch", "Deploy, document, and stay for the first weeks it is live."],
] as const;
