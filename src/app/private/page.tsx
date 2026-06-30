import { permanentRedirect } from 'next/navigation'

export default function PrivateRedirect() {
  permanentRedirect('/home')
}
