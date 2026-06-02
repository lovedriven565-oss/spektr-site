import { redirect } from 'next/navigation'

export default function PrivateRedirect() {
  redirect('/home')
}
