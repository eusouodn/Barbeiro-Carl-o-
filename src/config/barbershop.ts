export interface BarbershopConfig {
  brandName: string;
  /**
   * Link direto da plataforma de agendamento (opcional).
   * Se vazio, o botão de agendamento direciona para o WhatsApp com mensagem automática.
   */
  scheduleUrl: string;
  /**
   * Link oficial do WhatsApp (ex: "https://wa.me/message/...").
   * Quando preenchido, tem prioridade sobre whatsappNumber.
   */
  whatsappUrl: string;
  /**
   * Número oficial do WhatsApp com DDI e DDD (apenas números, usado caso whatsappUrl esteja vazio).
   * Exemplo: "5511999999999"
   */
  whatsappNumber: string;
  /**
   * Link completo ou @usuário do Instagram oficial da barbearia.
   * Exemplo: "https://www.instagram.com/barbeirocarlao"
   */
  instagramUrl: string;
  /**
   * Endereço completo da barbearia (opcional; exibido no rodapé somente quando preenchido).
   * Exemplo: "Rua Exemplo, 123 — Centro"
   */
  address: string;
  /**
   * Caminho ou URL da logo original (ex: "/logo.png").
   * Quando preenchida, a imagem será exibida exatamente no formato original, sem alterações.
   */
  logoUrl: string;
  messages: {
    schedule: string;
    assistant: string;
  };
}

export const barbershopConfig: BarbershopConfig = {
  brandName: 'CARLÃO BARBEIRO',
  scheduleUrl:
    import.meta.env.VITE_SCHEDULE_URL ?? 'https://barbeariavicente.ageenda.com.br/',
  whatsappUrl:
    import.meta.env.VITE_WHATSAPP_URL ?? 'https://wa.me/message/2XWZW6V2OGNZP1',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER ?? '',
  instagramUrl:
    import.meta.env.VITE_INSTAGRAM_URL ??
    'https://www.instagram.com/barbeirocarlao?dmpr=MWJjMzJjb3NndzVpcg==',
  address: import.meta.env.VITE_BARBERSHOP_ADDRESS ?? '',
  logoUrl: import.meta.env.VITE_BARBERSHOP_LOGO_URL ?? '/logo.png',
  messages: {
    schedule: 'Olá! Gostaria de agendar um horário na Carlão Barbeiro.',
    assistant: 'Olá! Gostaria de conversar com a assistente virtual da Carlão Barbeiro.',
  },
};

export function buildWhatsAppUrl(
  message: string,
  phoneNumber = barbershopConfig.whatsappNumber,
  directUrl = barbershopConfig.whatsappUrl
): string {
  const trimmedDirectUrl = directUrl.trim();
  if (/^https?:\/\//i.test(trimmedDirectUrl)) {
    return trimmedDirectUrl;
  }

  const digits = phoneNumber.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);

  if (digits.length > 0) {
    return `https://wa.me/${digits}?text=${encodedMessage}`;
  }

  return `https://wa.me/?text=${encodedMessage}`;
}

export function resolveScheduleUrl(): string {
  const trimmed = barbershopConfig.scheduleUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return buildWhatsAppUrl(barbershopConfig.messages.schedule);
}

export function resolveInstagramUrl(rawValue = barbershopConfig.instagramUrl): string {
  const trimmed = rawValue.trim();

  if (!trimmed) {
    return 'https://www.instagram.com/';
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const handle = trimmed.replace(/^@/, '');
  return `https://www.instagram.com/${encodeURIComponent(handle)}`;
}
