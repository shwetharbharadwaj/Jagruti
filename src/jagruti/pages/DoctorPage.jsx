import PageIntro from "../components/PageIntro.jsx";
import ContentSection from "../components/ContentSection.jsx";
export default function DoctorPage() {
 return <>
  <PageIntro title="Meet Your Doctor" subtitle="Dr. Sunil Kumar B.S.">
   <div className="jagruti-qualifications"><p>MBBS</p><p>PG Diploma in Preventive &amp; Promotive Health Care</p><p>Fellowship in Diabetes Mellitus</p><p>Certificate Course in Diabetology</p><p>KMC Registration No.: 57592</p></div>
  </PageIntro>
  <ContentSection title="Clinical Background" tone="soft">
   <p>Dr. Sunil Kumar has a professional background spanning clinical practice, diabetes care, global clinical research and healthcare technology.</p>
   <p>With more than two decades of experience in global clinical research and healthcare operations, his professional journey has included patient recruitment and retention, patient engagement, patient advocacy, clinical feasibility, diversity and inclusion, and global project management.</p>
   <p>His clinical interests include diabetes, obesity, preventive healthcare and metabolic health.</p>
   <p>His approach to clinical care is guided by the belief that individuals benefit from understanding their health, participating in decisions and receiving appropriate follow-up and education.</p>
   <p>At JAGRUTI, he seeks to bring together clinical knowledge, prevention, patient education and structured care.</p>
  </ContentSection>
  <ContentSection title="Clinical Philosophy">
   <blockquote className="jagruti-quote">“I believe that healthcare should go beyond treating a diagnosis. It should help individuals understand their health, recognise risks, make informed decisions and participate actively in improving their wellbeing.”</blockquote>
   <p className="jagruti-note">Please note: Clinical qualifications and services are described as documented. This profile does not imply specialist qualifications in Endocrinology or a separate Functional Medicine certification.</p>
  </ContentSection>
 </>;
}
