import { WorkGrid } from "./work-grid";

export function WorkSection() {
  return <section className="section" style={{ paddingTop: 0 }}>
    <div className="container">
      <div className="section-head">
        <div><span className="eyebrow reveal">Selected work</span><h2 className="reveal">Products built for <span className="gradient-text">real users.</span></h2></div>
      </div>
      <WorkGrid/>
    </div>
  </section>;
}
