import PageIntro from "../components/PageIntro.jsx";
import ContentSection from "../components/ContentSection.jsx";
import InfoCard from "../components/InfoCard.jsx";
const steps = [
 ["T – Testing & Risk Identification", "Identifying relevant health indicators and potential metabolic risk factors through clinical history, examination and appropriate investigations."],
 ["R – Risk Stratification", "Understanding the individual's clinical profile and relevant risk factors to support appropriate care planning."],
 ["A – Awareness & Activation", "Helping individuals understand their health status and encouraging active participation in their healthcare journey."],
 ["N – Nutrition & Lifestyle Medicine", "Discussing appropriate nutrition, physical activity and lifestyle considerations in the context of the individual's health needs."],
 ["S – Structured Care Pathways", "Developing an appropriate clinical plan based on the individual's assessment and healthcare requirements."],
 ["F – Follow-up & Monitoring", "Reviewing progress and relevant clinical indicators at appropriate intervals."],
 ["O – Outcomes Measurement", "Monitoring meaningful clinical indicators and progress where appropriate."],
 ["R – Research & Innovation", "Remaining open to evidence, learning and appropriate innovation that can improve healthcare practice."],
 ["M – Mentorship & Education", "Supporting continuous learning and health education for individuals and the wider healthcare community."],
];
export default function ApproachPage() {
 return <>
  <PageIntro title="The TRANSFORM™ Approach" subtitle="A structured pathway for metabolic health.">
   <p>At JAGRUTI, we believe that metabolic health care should be approached as a continuous process rather than a single consultation.</p>
   <p>TRANSFORM™ represents our proposed structured care framework.</p>
  </PageIntro>
  <ContentSection tone="soft"><div className="jagruti-card-grid transform-grid">{steps.map(([title,desc],i)=><InfoCard key={title} title={title} index={String(i+1).padStart(2,"0")}><p>{desc}</p></InfoCard>)}</div></ContentSection>
  <ContentSection title="TRANSFORM™ in Practice">
   <p>The framework is intended to connect:</p>
   <div className="jagruti-process">Assessment <span>→</span> Understanding <span>→</span> Care Planning <span>→</span> Follow-up <span>→</span> Learning</div>
   <p className="jagruti-note">The exact clinical pathway will depend on the individual's needs. TRANSFORM™ is a care framework, not a guarantee of a particular health outcome.</p>
  </ContentSection>
 </>;
}
