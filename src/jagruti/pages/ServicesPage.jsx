import PageIntro from "../components/PageIntro.jsx";
import ContentSection from "../components/ContentSection.jsx";
import InfoCard from "../components/InfoCard.jsx";
const services = [
 ["1. Diabetes Care", "For individuals with established diabetes who require assessment, treatment review, monitoring or ongoing clinical support.", ["Review of diabetes history and current treatment.", "Assessment of relevant clinical and metabolic indicators.", "Review of available investigation results.", "Discussion of treatment and lifestyle considerations.", "Follow-up planning and monitoring."]],
 ["2. Prediabetes & Diabetes Prevention", "For individuals with prediabetes, elevated blood glucose or other relevant risk factors.", ["Review of available risk information.", "Assessment of relevant clinical indicators.", "Discussion of preventive strategies.", "Nutrition and physical activity guidance.", "Individualised monitoring and follow-up."]],
 ["3. Obesity & Weight Management", "For individuals seeking medical assessment and support for overweight or obesity-related health concerns.", ["Weight history and relevant clinical background.", "Associated metabolic risk factors.", "Relevant investigations.", "Nutrition, physical activity and lifestyle factors.", "Appropriate management options and follow-up."]],
 ["4. Metabolic Health Assessment", "A clinical review of relevant factors that may influence metabolic health. Depending on the individual, this may include:", ["Blood glucose and diabetes risk.", "Body weight and relevant anthropometric measures.", "Blood pressure.", "Lipid profile.", "Other clinically indicated investigations.", "Lifestyle and family history."]],
 ["5. Nutrition & Lifestyle Guidance", "Lifestyle factors can play an important role in metabolic health. Where appropriate, consultations may include discussion of:", ["Dietary patterns.", "Physical activity.", "Sleep and daily routines.", "Behavioural and lifestyle considerations.", "Practical goals and follow-up."]],
 ["6. Preventive Health & Risk Assessment", "An opportunity to understand relevant health risks and discuss appropriate preventive measures based on individual clinical needs.", []],
];
export default function ServicesPage() {
 return <>
  <PageIntro title="Our Clinical Services" subtitle="JAGRUTI focuses on Diabetes, Obesity and Metabolic Health."><p>The appropriate consultation and care plan will depend on the individual's health history, clinical assessment and medical requirements.</p></PageIntro>
  <ContentSection>
   <div className="jagruti-card-grid services-grid">{services.map(([title,desc,items])=><InfoCard key={title} title={title}><p>{desc}</p>{items.length>0 && <><p className="jagruti-list-label">{title.startsWith("4.") ? "Depending on the individual, this may include:" : title.startsWith("5.") ? "Where appropriate, consultations may include discussion of:" : title.startsWith("1.") ? "Consultations may include:" : title.startsWith("2.") ? "The focus may include:" : "The consultation may consider:"}</p><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></>}</InfoCard>)}</div>
   <p className="jagruti-note">Clinical note: Services and investigations are subject to clinical assessment, availability and appropriate referral where required. No particular outcome is guaranteed.</p>
  </ContentSection>
 </>;
}
