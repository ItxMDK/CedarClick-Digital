import LeadForm from './LeadForm'

// Contact uses the shared LeadForm, which submits to the server-side
// /api/lead endpoint with validation, spam checks and honest success/failure
// states. Contact enquiries are tracked under consultation_submit with the
// form_type property set to "contact".
export default function ContactForm() {
  return (
    <LeadForm
      messageLabel="Tell us about the business goal"
      messagePlaceholder="What are you trying to grow, what is getting in the way, and what would a good outcome look like?"
      submitLabel="Send enquiry"
      submitEvent="consultation_submit"
      formType="contact"
    />
  )
}
