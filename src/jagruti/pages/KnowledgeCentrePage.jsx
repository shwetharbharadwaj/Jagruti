import PageIntro from "../components/PageIntro.jsx";
import ContentSection from "../components/ContentSection.jsx";
import InfoCard from "../components/InfoCard.jsx";
const topics = [
 ["Diabetes", ["Understanding diabetes.", "Understanding blood glucose and HbA1c.", "Recognising diabetes risk factors.", "Understanding diabetes monitoring.", "The importance of follow-up."]],
 ["Prediabetes & Prevention", ["What is prediabetes?", "Understanding diabetes risk.", "Lifestyle and prevention.", "When to seek clinical assessment."]],
 ["Obesity & Weight Management", ["Understanding overweight and obesity.", "Why weight management is individualised.", "Nutrition and physical activity.", "Understanding metabolic risk."]],
 ["Metabolic Health", ["What is metabolic health?", "Understanding blood pressure and cholesterol.", "The relationship between metabolic risk factors.", "The role of preventive assessment."]],
 ["Lifestyle & Health Education", ["Nutrition awareness.", "Physical activity.", "Sleep and health.", "Understanding long-term health behaviours."]],
];
export default function KnowledgeCentrePage() {
 return <>
  <PageIntro title="Understanding Metabolic Health" subtitle="Knowledge is an important part of prevention and care."><p>Our Knowledge Centre is intended to provide understandable educational information about diabetes, obesity and metabolic health.</p></PageIntro>
  <ContentSection tone="soft"><div className="jagruti-card-grid">{topics.map(([title,items])=><InfoCard key={title} title={title}><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></InfoCard>)}</div></ContentSection>
  <ContentSection><p className="jagruti-note">Medical disclaimer: Educational content is intended for general information and should not replace individual medical consultation, diagnosis or treatment. Please consult a qualified healthcare professional regarding your specific health concerns.</p></ContentSection>
 </>;
}
