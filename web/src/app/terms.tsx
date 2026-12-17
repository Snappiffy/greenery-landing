import terms from "../../Greenery_Terminos_y_Condiciones_v1.2_EN.md?raw";
import { LegalDocument, readDocument } from "../components/LegalDocument";

const document = readDocument(terms);

export default function Terms() {
  return (
    <LegalDocument
      route="/terms"
      title="Terms & Conditions"
      description="Review the terms that govern use of the Greenery Web Platform, Mobile App, and related services."
      document={document}
    />
  );
}
