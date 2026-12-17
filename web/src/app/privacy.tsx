import privacy from "../../Greenery_Politica_de_Privacidad_v1.2_EN.md?raw";
import { LegalDocument, readDocument } from "../components/LegalDocument";

const document = readDocument(privacy);

export default function Privacy() {
  return (
    <LegalDocument
      route="/privacy"
      title="Privacy Policy"
      description="Learn how Greenery Productions collects, uses, and protects personal information across its platform and services."
      document={document}
    />
  );
}
