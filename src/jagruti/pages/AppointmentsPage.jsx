import PageIntro from "../components/PageIntro.jsx";
import ContentSection from "../components/ContentSection.jsx";
export default function AppointmentsPage() {
 return <>
  <PageIntro title="Take the First Step Towards Understanding Your Metabolic Health">
   <p>Whether you are living with diabetes, concerned about your weight, at risk of diabetes or interested in understanding your metabolic health, you can contact JAGRUTI to enquire about an appropriate consultation.</p>
  </PageIntro>
  <ContentSection tone="soft">
   <div className="jagruti-contact-grid">
    <div><h2>Appointment Enquiries</h2><p>Telephone: [Insert clinic contact number]</p><p>WhatsApp: [Insert clinic WhatsApp number, if applicable]</p><p>Email: [Insert clinic email address]</p></div>
    <div><h2>Centre Details</h2><p><strong>JAGRUTI</strong><br/>Centre for Diabetes • Obesity • Metabolic Health<br/>A JAGFORM Health Initiative</p><p>Address: [Insert confirmed Hyderabad clinic address]</p><p>Consultation timings: [Insert confirmed days and timings]</p></div>
   </div>
  </ContentSection>
  <ContentSection title="Appointment Enquiry Form">
   <form className="jagruti-form" onSubmit={event=>event.preventDefault()}>
    <label>Name<input name="name" type="text" autoComplete="name" /></label>
    <label>Mobile number<input name="mobile" type="tel" autoComplete="tel" /></label>
    <label>Email address (optional)<input name="email" type="email" autoComplete="email" /></label>
    <label>Preferred consultation date<input name="date" type="date" /></label>
    <label>Reason for enquiry (optional)<textarea name="reason" rows="4" /></label>
    <p className="jagruti-note">Please do not submit sensitive medical reports or emergency medical information through a general enquiry form.</p>
    <button className="jagruti-button" type="submit">Request an Appointment</button>
   </form>
   <h3 className="jagruti-subheading">Important Information</h3>
   <p>Submitting an appointment enquiry does not constitute a confirmed appointment. The clinic team will contact you to confirm availability.</p>
  </ContentSection>
 </>;
}
