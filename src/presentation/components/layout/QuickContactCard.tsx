import { useState, type FormEvent } from 'react'
import type { ProfileInfo } from '../../../domain/entities/profile'
import { sendContactEmail } from '../../../infrastructure/services/emailService'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { useLanguage } from '../../hooks/useLanguage'
import { useToast } from '../../hooks/useToast'
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from '../Icons'

interface QuickContactCardProps {
  profile: ProfileInfo
}

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error'

export function QuickContactCard({ profile }: QuickContactCardProps) {
  const { t } = useLanguage()
  const { copied, copy } = useCopyToClipboard()
  const toast = useToast()
  const [showComposer, setShowComposer] = useState(false)
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleCopyEmail = async () => {
    const ok = await copy(profile.email)
    if (ok) {
      toast.success(t.quickContact.copySuccessToast)
    } else {
      toast.error(t.quickContact.copyErrorToast)
    }
  }

  const handleToggleComposer = () => {
    setShowComposer((prev) => !prev)
    if (status === 'sent' || status === 'error') {
      setStatus('idle')
      setErrorMessage('')
    }
  }

  const handleSendEmail = async (event: FormEvent) => {
    event.preventDefault()
    if (!message.trim() || status === 'sending') return

    setStatus('sending')
    setErrorMessage('')

    try {
      await sendContactEmail({
        senderName,
        senderEmail,
        message,
      })
      setStatus('sent')
      setSenderName('')
      setSenderEmail('')
      setMessage('')
      setShowComposer(false)
      toast.success(t.quickContact.sentSuccessToast)
    } catch {
      const msg = t.quickContact.sendError
      setStatus('error')
      setErrorMessage(msg)
      toast.error(msg)
    }
  }

  const mailtoFallbackHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `${t.quickContact.mailtoSubjectPrefix}${profile.name}${t.quickContact.mailtoSubjectSuffix}`,
  )}&body=${encodeURIComponent(message.trim())}`

  return (
    <div className="flex flex-col gap-3 rounded-[10px] border border-[#BDC9C6] bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[12px] leading-[16px] text-[#3E4947]">
          {t.quickContact.title}
        </span>
        <button
          type="button"
          onClick={handleToggleComposer}
          aria-expanded={showComposer}
          className="font-mono text-[11px] leading-[14px] text-[#005C55] underline underline-offset-4 transition-colors duration-150 hover:text-[#0F766E]"
        >
          {showComposer ? t.quickContact.closeComposer : t.quickContact.openComposer}
        </button>
      </div>

      <div className="flex min-w-0 items-center justify-between gap-2">
        <a
          href={`mailto:${profile.email}`}
          className="min-w-0 truncate rounded-[4px] font-mono text-[12px] leading-[16px] text-[#005C55] underline underline-offset-4 hover:text-[#0F766E]"
        >
          {profile.email}
        </a>
        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label={copied ? t.quickContact.emailCopied : t.quickContact.copyEmail}
          title={copied ? t.quickContact.emailCopied : t.quickContact.copyEmail}
          className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-[6px] border border-[#BDC9C6] bg-[#F1F4F3] text-[#3E4947] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.94] lg:min-h-[32px] lg:min-w-[32px]"
        >
          {copied ? (
            <CheckIcon className="size-4 text-[#005C55]" />
          ) : (
            <CopyIcon className="size-4" />
          )}
        </button>
        <span aria-live="polite" className="sr-only">
          {copied ? t.quickContact.copySuccessToast : ''}
        </span>
      </div>

      {showComposer && (
        <form
          onSubmit={handleSendEmail}
          className="flex flex-col gap-2 border-t border-[#BDC9C6] pt-2.5"
        >
          <input
            type="text"
            value={senderName}
            onChange={(event) => setSenderName(event.target.value)}
            placeholder={t.quickContact.namePlaceholder}
            aria-label={t.quickContact.nameLabel}
            disabled={status === 'sending'}
            className="w-full rounded-[6px] border border-[#BDC9C6] bg-[#F7FAF8] px-2.5 py-1.5 text-[12px] leading-[18px] text-[#181C1C] placeholder:text-[#6B7673] focus:border-[#005C55] focus:outline-none disabled:opacity-60"
          />
          <input
            type="email"
            value={senderEmail}
            onChange={(event) => setSenderEmail(event.target.value)}
            placeholder={t.quickContact.emailPlaceholder}
            aria-label={t.quickContact.emailLabel}
            disabled={status === 'sending'}
            className="w-full rounded-[6px] border border-[#BDC9C6] bg-[#F7FAF8] px-2.5 py-1.5 text-[12px] leading-[18px] text-[#181C1C] placeholder:text-[#6B7673] focus:border-[#005C55] focus:outline-none disabled:opacity-60"
          />
          <textarea
            id="quick-contact-message"
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={2}
            placeholder={t.quickContact.messagePlaceholder}
            aria-label={t.quickContact.messageLabel}
            disabled={status === 'sending'}
            className="w-full resize-none rounded-[6px] border border-[#BDC9C6] bg-[#F7FAF8] px-2.5 py-1.5 text-[12px] leading-[18px] text-[#181C1C] placeholder:text-[#6B7673] focus:border-[#005C55] focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={!message.trim() || status === 'sending'}
            className="inline-flex min-h-[36px] w-full items-center justify-center rounded-[6px] bg-[#005C55] px-3 py-1.5 font-mono text-[12px] font-medium leading-[16px] text-white transition-[background-color,opacity,transform] duration-150 ease-out hover:bg-[#0F766E] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 lg:min-h-[32px]"
          >
            {status === 'sending' ? t.quickContact.sending : t.quickContact.send}
          </button>

          {status === 'sent' && (
            <p
              role="status"
              className="rounded-[5px] bg-[#E1EEEA] px-2.5 py-1.5 font-mono text-[11px] leading-[16px] text-[#005C55]"
            >
              {t.quickContact.sentSuccessInline}
            </p>
          )}

          {status === 'error' && (
            <p
              role="alert"
              className="rounded-[5px] bg-[#FDECEC] px-2.5 py-1.5 text-[11px] leading-[16px] text-[#8B2635]"
            >
              {errorMessage}{' '}
              <a
                href={mailtoFallbackHref}
                className="font-medium underline underline-offset-2"
              >
                {t.quickContact.openEmail}
              </a>
            </p>
          )}
        </form>
      )}

      <div className="grid grid-cols-3 items-center gap-1 border-t border-[#BDC9C6] pt-2.5 font-mono text-[11px] leading-[16px] text-[#3E4947]">
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center justify-start gap-0.5 whitespace-nowrap transition-colors duration-150 hover:text-[#005C55] lg:min-h-0"
        >
          <span>GitHub</span>
          <ArrowUpRightIcon className="size-3 shrink-0" />
        </a>
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center justify-center gap-0.5 whitespace-nowrap transition-colors duration-150 hover:text-[#005C55] lg:min-h-0"
        >
          <span>LinkedIn</span>
          <ArrowUpRightIcon className="size-3 shrink-0" />
        </a>
        <a
          href={profile.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center justify-end gap-0.5 whitespace-nowrap transition-colors duration-150 hover:text-[#005C55] lg:min-h-0"
        >
          <span>Instagram</span>
          <ArrowUpRightIcon className="size-3 shrink-0" />
        </a>
      </div>
    </div>
  )
}
