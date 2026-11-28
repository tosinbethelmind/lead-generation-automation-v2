import { redirect } from 'next/navigation';
export default function RedirectPage() {
  redirect('/ads/academic?offer=phd');
}
