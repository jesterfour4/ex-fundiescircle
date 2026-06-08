import { useInvite } from '../context/InviteContext'

export default function InviteButton({ className = 'btn btn-primary', children = 'Request an Invite' }) {
  const { openInvite } = useInvite()
  return (
    <button className={className} onClick={openInvite} type="button">
      {children}
    </button>
  )
}
