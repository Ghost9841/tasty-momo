import AuthForm from '../AuthForm'
import { signUpWithEmail } from '../actions'

export const metadata = { title: 'Sign up', robots: { index: false } }

export default function SignUpPage() {
  return <AuthForm mode="sign-up" action={signUpWithEmail} />
}
