export interface SendEmailPayload {
  senderName?: string
  senderEmail?: string
  message: string
}

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'

export async function sendContactEmail({
  senderName,
  senderEmail,
  message,
}: SendEmailPayload): Promise<void> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  if (!serviceId || !templateId || !publicKey) {
    throw new Error('Konfigurasi EmailJS belum lengkap.')
  }

  const cleanName = senderName?.trim() || 'Pengunjung Portofolio'
  const cleanEmail = senderEmail?.trim() || ''
  const cleanMessage = message.trim()

  const templateParams: Record<string, string> = {
    name: cleanName,
    from_name: cleanName,
    email: cleanEmail || 'Tidak dicantumkan',
    from_email: cleanEmail || 'Tidak dicantumkan',
    title: `Pesan Portofolio dari ${cleanName}`,
    message: cleanMessage,
  }

  if (cleanEmail) {
    templateParams.reply_to = cleanEmail
  }

  const response = await fetch(EMAILJS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: templateParams,
    }),
  })

  if (!response.ok) {
    const errorText = await response.text().catch(() => '')
    throw new Error(errorText || 'Gagal mengirim pesan. Silakan coba lagi.')
  }
}
