import { useSignIn } from "@clerk/clerk-react";
import { Button } from "./ui/button";

const SignInOAuthButtons = () => {
	const { signIn, isLoaded } = useSignIn();

	if (!isLoaded) {
		return (
			<Button disabled className='w-full opacity-80 h-11'>
				Loading...
			</Button>
		);
	}

	const signInWithGoogle = async () => {
		try {
			await signIn.authenticateWithRedirect({
				strategy: "oauth_google",
				redirectUrl: "/sso-callback",
				redirectUrlComplete: "/auth-callback",
			});
		} catch (err) {
			// eslint-disable-next-line no-console
			console.error("Google sign-in failed", err);
		}
	};

	return (
		<Button
			onClick={signInWithGoogle}
			variant={"secondary"}
			className='w-full bg-white text-black border border-zinc-200 h-11'
			aria-label='Continue with Google'
		>
			<img src='/google.svg' alt='Google' className='w-5 h-5' />
			<span>Continue with Google</span>
		</Button>
	);
};
export default SignInOAuthButtons;