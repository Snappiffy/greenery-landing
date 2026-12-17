const translations = {
  "[FECHA DE PUBLICACIÓN]": "[Publication date pending]",
  "[FECHA DE ÚLTIMA ACTUALIZACIÓN]": "[Last updated date pending]",
  "[CONFIRMAR]": "[To be confirmed]",
  "[CONFIRMAR.]": "[To be confirmed.]",
  "[CONFIRMAR: Atlas u otro host]": "[Confirm Atlas or another host]",
  "[CONFIRMAR con cada proveedor antes de publicar.]":
    "[Confirm with each provider before publication.]",
  "[CONFIRMAR nombre exacto del menú]": "[Confirm the exact menu name]",
  "[NÚMERO GRATUITO]": "[Toll-free number pending]",
  "[NÚMERO GRATUITO — pendiente de Greenery]": "[Toll-free number pending from Greenery]",
  "[LISTA DE PROVEEDORES: pendiente de confirmación final por Greenery. Actualizar esta tabla antes de cada publicación.]":
    "[PROVIDER LIST: Pending final confirmation from Greenery. Update this table before each publication.]",
  "[PROPUESTA — pendiente de confirmación por Greenery y revisión legal.]":
    "[PROPOSED — pending confirmation by Greenery and legal review.]",
  "[OPCIONAL — activar solo tras revisión legal.]": "[OPTIONAL — enable only after legal review.]",
  '[CLÁUSULA DE PROPIEDAD DEL SOFTWARE — conformar con el contrato de desarrollo con Snappiffy antes de publicar. Texto propuesto: "Entre las partes, y sujeto al pago de los honorarios aplicables, Greenery es propietaria de los entregables de software personalizado desarrollados para Greenery, tanto para el Web Platform como para el Mobile App. Las herramientas, frameworks, bibliotecas y conocimientos preexistentes del desarrollador siguen siendo propiedad del desarrollador, y este otorga a Greenery una licencia perpetua, no exclusiva y libre de regalías para usarlos como parte de los entregables."]':
    '[SOFTWARE OWNERSHIP CLAUSE — align with the Snappiffy development agreement before publication. Proposed text: "As between the parties, and subject to payment of the applicable fees, Greenery owns the custom software deliverables developed for Greenery for both the Web Platform and the Mobile App. The developer retains ownership of its pre-existing tools, frameworks, libraries, and know-how, and grants Greenery a perpetual, non-exclusive, royalty-free license to use them as part of the deliverables."]',
};

export function translateDraft(markdown: string) {
  for (const [original, translation] of Object.entries(translations)) {
    markdown = markdown.replaceAll(original, translation);
  }
  return markdown;
}
