export const site = {
  name: "Beatriz de S. Caldas",
  profession: "Nutricionista",
  // CRN conforme o nome do perfil no Instagram (@biacaldasnutri):
  // "Beatriz de S. Caldas | Nutricionista Manaus | CRN7 15.349".
  crn: "CRN7 15.349",
  title: "Beatriz de S. Caldas | Nutricionista em Manaus — pra quem cansou de recomeçar toda segunda",
  // TODO: confirmar o WhatsApp exato. O link da bio (linklist.bio/nutribiacaldas)
  // leva a "Acompanhamento Online" (wa.me) e "Clínica IDÉE" (bit.ly), mas o
  // número não pôde ser confirmado na leitura pública. Até confirmar, todos
  // os CTAs apontam para o link da bio.
  phone: "",
  displayPhone: "",
  contactUrl: "https://linklist.bio/nutribiacaldas",
  instagram: "https://www.instagram.com/biacaldasnutri/",
  instagramHandle: "@biacaldasnutri",
  description:
    "Beatriz de S. Caldas, nutricionista em Manaus (AM). Nutrição comportamental e gentil para quem cansou de recomeçar toda segunda: vida real com uma pitada de ciência, acompanhamento online e na Clínica IDÉE.",
};

export function bookingLink(kind?: "presencial" | "online") {
  void kind;
  // TODO: trocar pelo wa.me confirmado (com mensagem) quando o número for validado.
  return site.contactUrl;
}
