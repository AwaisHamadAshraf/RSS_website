import LegalPage from "./LegalPage";

const sections = [
  { title: "Our privacy commitment", body: "Remote School System is designed for schools that handle sensitive information. We collect and use information only as needed to operate, secure, support, and improve the service." },
  { title: "Information we process", items: ["Account and contact details, such as names, school information, email addresses, and support requests.", "School-provided records and content needed to deliver authorised platform features.", "Technical information, such as device, browser, log, and security event data used to operate and protect the service."] },
  { title: "How we use information", items: ["Provide, maintain, and personalise the services requested by your school or district.", "Protect accounts, detect misuse, and maintain the security and reliability of the platform.", "Respond to support requests and communicate important service updates.", "Meet legal obligations and enforce applicable agreements."] },
  { title: "How information is shared", body: "We do not sell personal information. Information is shared only with authorised users, your school or district, vetted service providers that help us operate the platform, or where disclosure is required by law or necessary to protect people and the service." },
  { title: "Security and retention", body: "We use administrative, technical, and organisational safeguards designed to protect information. We retain data for as long as needed to provide the service, meet contractual and legal obligations, resolve disputes, and enforce agreements." },
  { title: "Your choices and questions", body: "Access, correction, deletion, and other privacy requests should generally be directed to the school or district that controls the information. For questions about this policy or our privacy practices, please contact our team." },
];

const Privacy = () => <LegalPage eyebrow="Privacy" title="Privacy Policy" summary="A clear overview of how Remote School System handles information entrusted to us by schools, educators, students, and families." sections={sections} />;

export default Privacy;
