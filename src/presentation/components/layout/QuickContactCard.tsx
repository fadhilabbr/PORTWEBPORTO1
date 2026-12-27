import type { ProfileInfo } from '../../../domain/entities/profile'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { CheckIcon, CopyIcon } from '../Icons'

interface QuickContactCardProps {
  profile: ProfileInfo
}

export function QuickContactCard({ profile }: QuickContactCardProps) {
  const { copied, copy } = useCopyToClipboard()

  return (
    <div className="flex flex-col gap-2 rounded-[10px] border border-[#BDC9C6] bg-white p-4">
      <span className="font-mono text-[12px] leading-[16px] text-[#3E4947]">
        Kontak cepat
      </span>
      <div className="flex min-w-0 items-center justify-between gap-2">
        <a
          href={`mailto:${profile.email}`}
          className="min-w-0 truncate rounded-[4px] font-mono text-[12px] leading-[16px] text-[#005C55] underline underline-offset-4"
        >
          {profile.email}
        </a>
        <button
          type="button"
          onClick={() => copy(profile.email)}
          aria-label={copied ? 'Email tersalin' : 'Salin alamat email'}
          title={copied ? 'Email tersalin' : 'Salin alamat email'}
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[6px] border border-[#BDC9C6] bg-[#F1F4F3] text-[#3E4947] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.94] lg:min-h-[32px] lg:min-w-[32px]"
        >
          {copied ? (
            <CheckIcon className="size-4 text-[#005C55]" />
          ) : (
            <CopyIcon className="size-4" />
          )}
        </button>
        <span aria-live="polite" className="sr-only">
          {copied ? 'Alamat email berhasil disalin' : ''}
        </span>
      </div>
      <div className="flex items-center gap-4 border-t border-[#BDC9C6] pt-2.5 font-mono text-[12px] leading-[16px] text-[#3E4947]">
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center transition-colors duration-150 hover:text-[#005C55] lg:min-h-0"
        >
          GitHub ↗
        </a>
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center transition-colors duration-150 hover:text-[#005C55] lg:min-h-0"
        >
          LinkedIn ↗
        </a>
      </div>
    </div>
  )
}
