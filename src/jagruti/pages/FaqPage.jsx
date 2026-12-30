import { useState } from "react";
import PageIntro from "../components/PageIntro.jsx";
import ContentSection from "../components/ContentSection.jsx";
const faqs = [
 ["1. What is JAGRUTI?", "JAGRUTI is a JAGFORM Health initiative focused on Diabetes, Obesity and Metabolic Health."],
 ["2. What conditions does JAGRUTI focus on?", "The clinical focus includes diabetes, prediabetes, obesity, weight-related health concerns and relevant metabolic risk factors."],
 ["3. Do I need to have diabetes to visit JAGRUTI?", "No. Individuals seeking assessment of diabetes risk, prediabetes, obesity or metabolic health may enquire about an appropriate consultation."],
 ["4. Should I bring previous investigation reports?", "Yes, if available. Previous reports and prescriptions can help the doctor understand your health history."],
 ["5. Will I need blood tests?", "This depends on your clinical assessment. The doctor will advise investigations when appropriate."],
 ["6. Does JAGRUTI provide nutrition and lifestyle guidance?", "Nutrition and lifestyle considerations may be discussed as part of an appropriate clinical consultation."],
 ["7. How often should I return for follow-up?", "Follow-up intervals depend on your health condition, treatment and clinical requirements. The doctor will discuss an appropriate plan."],
 ["8. Can I book an appointment in advance?", "Please contact the centre through the appointment enquiry details provided on this website."],
 ["9. Does JAGRUTI provide emergency services?", "JAGRUTI is not presented as an emergency care facility. For an emergency, please contact the nearest emergency department or emergency medical service."],
];
export default function FaqPage() {
 const [open, setOpen] = useState(0);
 return <>
  <PageIntro title="Frequently Asked Questions" />
  <ContentSection tone="soft"><div className="jagruti-faq-list">{faqs.map(([q,a],i)=><article className="jagruti-faq" key={q}><button type="button" aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}><span>{q}</span><span aria-hidden="true">{open===i?"−":"+"}</span></button>{open===i && <p>{a}</p>}</article>)}</div></ContentSection>
 </>;
}
