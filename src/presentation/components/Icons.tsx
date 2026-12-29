import { Icon } from '@iconify/react'

interface IconProps {
  className?: string
}

function makeIcon(icon: string) {
  return function IconifyGlyph({ className = 'size-4' }: IconProps) {
    return <Icon icon={icon} className={className} aria-hidden="true" />
  }
}

export const DownloadIcon = makeIcon('lucide:download')
export const UserIcon = makeIcon('lucide:user')
export const BriefcaseIcon = makeIcon('lucide:briefcase')
export const FolderIcon = makeIcon('lucide:folder')
export const CopyIcon = makeIcon('lucide:copy')
export const CheckIcon = makeIcon('lucide:check')
export const MenuIcon = makeIcon('lucide:menu')
export const CloseIcon = makeIcon('lucide:x')
export const ArrowLeftIcon = makeIcon('lucide:arrow-left')
export const ArrowRightIcon = makeIcon('lucide:arrow-right')
export const ArrowUpRightIcon = makeIcon('lucide:arrow-up-right')
export const AlertCircleIcon = makeIcon('lucide:circle-alert')
export const InfoIcon = makeIcon('lucide:info')
