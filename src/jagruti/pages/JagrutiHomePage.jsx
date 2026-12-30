import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";
import ContentSection from "../components/ContentSection.jsx";
import InfoCard from "../components/InfoCard.jsx";

const focusAreas = [
  ["Diabetes Care", "Clinical assessment and ongoing care for individuals living with diabetes, with attention to monitoring, treatment review, education and follow-up."],
  ["Obesity & Weight Management", "An individualised clinical approach to understanding weight-related health concerns and discussing appropriate management options."],
  ["Prediabetes & Diabetes Prevention", "Risk assessment, awareness and preventive guidance for individuals who may be at increased risk of developing diabetes."],
  ["Metabolic Health Assessment", "An integrated review of relevant health indicators and risk factors to support informed clinical decision-making."],
  ["Nutrition & Lifestyle Guidance", "Guidance on nutrition, physical activity and lifestyle factors as appropriate to the individual's clinical needs."],
];
const pathway = ["Testing & Risk Identification", "Risk Stratification", "Awareness & Activation", "Nutrition & Lifestyle Medicine", "Structured Care Pathways", "Follow-up & Monitoring", "Outcomes Measurement", "Research & Innovation", "Mentorship & Education"];
export default function JagrutiHomePage() {
  return <>
    <PageIntro eyebrow="A JAGFORM Health Initiative" title="JAGRUTI" subtitle="Centre for Diabetes • Obesity • Metabolic Health">
      <p className="jagruti-hero-line">Transforming Metabolic Health.</p>
      <p className="jagruti-lead">Your health journey begins with understanding.</p>
      <p>Diabetes, obesity and metabolic health are interconnected aspects of health that deserve a thoughtful, individualised and structured approach.</p>
      <p>At JAGRUTI, our focus is on helping individuals understand their health, identify relevant risk factors, explore appropriate care options and participate actively in their healthcare journey.</p>
      <p>We believe that better metabolic health begins with prevention and awareness, is strengthened by appropriate clinical care and continues through education and follow-up.</p>
      <p className="jagruti-philosophy-line">Our philosophy: Prevention • Awareness • Care • Education • Stewardship.</p>
      <div className="jagruti-actions"><Link className="jagruti-button" to="/HomePage">JAGFORM</Link><Link className="jagruti-button secondary" to="/Jagruti/services">Explore Our Services</Link></div>
    </PageIntro>
    <ContentSection title="Our Areas of Focus" tone="soft">
      <div className="jagruti-card-grid">{focusAreas.map(([title, body], i) => <InfoCard key={title} title={title} index={String(i+1).padStart(2,"0")}><p>{body}</p></InfoCard>)}</div>
    </ContentSection>
    <ContentSection title="Our Approach: TRANSFORM™" intro="Our approach is organised around a structured pathway.">
      <ol className="jagruti-pathway-list">{pathway.map((item, i) => <li key={item}><span>{String(i+1).padStart(2,"0")}</span>{item}</li>)}</ol>
    </ContentSection>
    <ContentSection title="Why JAGRUTI?" tone="soft">
      <p>We believe that metabolic health care should be:</p>
      <ul className="jagruti-check-list"><li>Individual-centred.</li><li>Prevention-oriented.</li><li>Evidence-informed.</li><li>Structured and continuous.</li><li>Supported by education and awareness.</li></ul>
    </ContentSection>
    <ContentSection title="Begin Your Health Journey">
      <p>Understanding your health is an important first step.</p>
      <p>Contact JAGRUTI to enquire about consultation availability and the services offered.</p>
      <Link className="jagruti-button" to="/Jagruti/appointments">Request an Appointment</Link>
      <p className="jagruti-note">JAGRUTI – A JAGFORM Health Initiative.</p>
    </ContentSection>
  </>;
}
