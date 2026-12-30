import PageIntro from "../components/PageIntro.jsx";
import ContentSection from "../components/ContentSection.jsx";
import InfoCard from "../components/InfoCard.jsx";
const journey = [
 ["Step 1: Appointment Enquiry", "Contact the centre to enquire about consultation availability and the services offered."],
 ["Step 2: Initial Consultation", "Your consultation may include a review of your health history, current concerns, previous investigations and relevant lifestyle factors."],
 ["Step 3: Clinical Assessment", "The doctor will assess relevant clinical information and determine whether further investigations or referrals are appropriate."],
 ["Step 4: Understanding Your Health", "The findings and their implications will be discussed with you in an understandable manner."],
 ["Step 5: Care Planning", "An appropriate care plan will be discussed based on your individual clinical needs."],
 ["Step 6: Follow-up & Monitoring", "Follow-up will be planned according to your condition, treatment and clinical requirements."],
];
const bring = ["Previous medical records.", "Recent blood investigation reports.", "Current medication details or prescriptions.", "Previous diabetes or weight-management records.", "Relevant specialist consultation notes."];
export default function PatientJourneyPage() {
 return <>
  <PageIntro title="Your Journey at JAGRUTI"><p>We want individuals to understand what to expect when they approach JAGRUTI.</p></PageIntro>
  <ContentSection tone="soft"><div className="jagruti-card-grid journey-grid">{journey.map(([title,desc],i)=><InfoCard key={title} title={title} index={String(i+1).padStart(2,"0")}><p>{desc}</p></InfoCard>)}</div></ContentSection>
  <ContentSection title="What to Bring for Your First Consultation"><p>Where available, please bring:</p><ul className="jagruti-check-list">{bring.map(item=><li key={item}>{item}</li>)}</ul><p className="jagruti-note">You do not need to arrange investigations independently before your first visit unless advised.</p></ContentSection>
 </>;
}
