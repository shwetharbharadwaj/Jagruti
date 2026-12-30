import PageIntro from "../components/PageIntro.jsx";
import ContentSection from "../components/ContentSection.jsx";
import InfoCard from "../components/InfoCard.jsx";
const values = [
 ["Stewardship", "Responsible and thoughtful care."],
 ["Compassion", "Respecting every individual's needs and circumstances."],
 ["Excellence", "Striving for quality and continuous improvement."],
 ["Integrity", "Being transparent, ethical and accountable."],
 ["Innovation", "Remaining open to appropriate advances in healthcare."],
];
export default function AboutJagrutiPage() {
 return <>
  <PageIntro title="About JAGRUTI" subtitle="A specialist focus on metabolic health.">
   <p>JAGRUTI is a JAGFORM Health initiative dedicated to Diabetes, Obesity and Metabolic Health.</p>
   <p>The name JAGRUTI reflects our belief that awareness and understanding are important foundations for meaningful health transformation.</p>
   <p>We believe that individuals should be encouraged to understand their health risks, participate in clinical decisions and take an active role in their healthcare journey.</p>
   <p>Our focus is not limited to a single measurement or diagnosis. We seek to consider the broader clinical context relevant to each individual.</p>
  </PageIntro>
  <ContentSection title="Our Mission" tone="soft"><p className="jagruti-lead">To transform metabolic health through prevention, awareness, care and education.</p></ContentSection>
  <ContentSection title="Our Vision"><p className="jagruti-lead">To encourage a more proactive and informed approach to diabetes, obesity and metabolic health.</p></ContentSection>
  <ContentSection title="Our Values" tone="soft"><div className="jagruti-card-grid">{values.map(([title,body])=><InfoCard key={title} title={title}><p>{body}</p></InfoCard>)}</div></ContentSection>
  <ContentSection title="Our Clinical Philosophy"><p>Metabolic health is influenced by multiple factors. Understanding an individual's health status requires consideration of clinical history, relevant investigations, lifestyle and other factors that may affect health.</p><p>At JAGRUTI, we believe in a structured approach that connects assessment, risk understanding, care planning, monitoring and education.</p></ContentSection>
 </>;
}
