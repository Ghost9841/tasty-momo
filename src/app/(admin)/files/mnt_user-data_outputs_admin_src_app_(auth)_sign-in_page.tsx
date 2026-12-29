import AuthForm from '../AuthForm'
import { signInWithEmail } from '../actions'

export const metadata = { title: 'Sign in', robots: { index: false } }

export default function SignInPage() {
  return <AuthForm mode="sign-in" action={signInWithEmail} />
}
