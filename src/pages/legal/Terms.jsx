import LegalPage from "./LegalPage";

const sections = [
  { title: "Acceptance of these terms", body: "By accessing or using Remote School System, you agree to these Terms & Conditions. If you use the service for a school or district, you confirm that you are authorised to accept these terms on its behalf." },
  { title: "Using the service", items: ["Keep account credentials confidential and promptly tell us about suspected unauthorised access.", "Use the platform only for lawful educational and administrative purposes.", "Provide accurate information and ensure that the people you invite have permission to access it.", "Do not disrupt, reverse engineer, or attempt to gain unauthorised access to the service or its data."] },
  { title: "School data and responsibilities", body: "Your school or district retains ownership of the content and records it submits to the platform. You are responsible for establishing appropriate permissions, notices, and consents for that information, including student and family data." },
  { title: "Availability and updates", body: "We work to keep the service secure and available, but maintenance, upgrades, or events outside our control may occasionally affect access. We may update features to improve the platform, provided we do not materially reduce the core service during an active subscription." },
  { title: "Termination", body: "You may stop using the service in accordance with your agreement. We may suspend access when necessary to protect the platform, users, or data, or where these terms are materially breached. Data handling following termination is governed by your applicable agreement and our Privacy Policy." },
  { title: "Changes to these terms", body: "We may update these terms as the service or applicable requirements evolve. Material changes will be communicated through the service or an appropriate contact channel. Continued use after the effective date means you accept the updated terms." },
];

const Terms = () => <LegalPage eyebrow="Legal" title="Terms & Conditions" summary="The terms that help keep Remote School System reliable, secure, and useful for every school community." sections={sections} />;

export default Terms;
