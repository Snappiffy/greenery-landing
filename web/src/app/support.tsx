import { Page } from "../components/Page";
import { ContactInformation, SupportForm } from "../components/SupportForm";

export default function Support() {
  return (
    <Page
      title="Support"
      category="Contact Greenery"
      description="Get help with the Greenery platform or ask us about our terms and privacy policy."
    >
      <div className="support-layout">
        <SupportForm />
        <ContactInformation />
      </div>
    </Page>
  );
}
