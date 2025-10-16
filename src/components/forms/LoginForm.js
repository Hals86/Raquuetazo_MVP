import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LogIn, Mail, Lock, Google, Facebook } from 'lucide-react';
import { useRouter } from 'next/navigation';

// Zod schema for Login Form
const loginFormSchema = z.object({
    emailOrUsername: z.string().superRefine((val, ctx) => {
        if (val.includes('@')) {
            // It's an email
            if (!z.string().email().safeParse(val).success) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: 'Invalid email address',
                });
            }
        } else {
            // It's a username
            if (val.length < 3) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: 'Username must be at least 3 characters',
                });
            }
        }
    }),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function LoginForm() {
    const router = useRouter();
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(loginFormSchema),
        defaultValues: {
            emailOrUsername: '',
            password: '',
        },
    });

    const onSubmit = async (data) => {
        console.log('Login data submitted:', data);
        // Placeholder for NextAuth.js or Supabase login
        // const { user, error } = await supabase.auth.signInWithPassword({
        //   email: data.emailOrUsername.includes('@') ? data.emailOrUsername : undefined,
        //   password: data.password,
        // });
        // if (error) {
        //   console.error('Login error:', error.message);
        //   alert(`Login failed: ${error.message}`);
        // } else {
        //   console.log('User logged in:', user);
        //   alert('Login successful!');
        //   router.push('/dashboard');
        // }
        alert('Login successful! (Placeholder)');
        router.push('/dashboard');
    };

    const handleOAuthLogin = async (provider) => {
        console.log(`Logging in with ${provider}`);
        // Placeholder for Supabase OAuth login
        // const { error } = await supabase.auth.signInWithOAuth({
        //   provider: provider,
        //   options: {
        //     redirectTo: `${window.location.origin}/auth/callback`,
        //   },
        // });
        // if (error) {
        //   console.error(`Error logging in with ${provider}:`, error.message);
        // } else {
        //   // User will be redirected by Supabase
        // }
        alert(`OAuth login with ${provider} initiated! (Placeholder)`);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-gray-800 text-center">Login to Raquetazo</h2>

            <div>
                <label htmlFor="emailOrUsername" className="block text-sm font-medium text-gray-700">Email or Username</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-gray-400" aria-hidden="true" />
                    </div>
                    <input
                        type="text"
                        id="emailOrUsername"
                        {...register('emailOrUsername')}
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                        placeholder="you@example.com or username"
                        aria-invalid={errors.emailOrUsername ? "true" : "false"}
                        aria-describedby="emailOrUsername-error"
                    />
                </div>
                {errors.emailOrUsername && <p id="emailOrUsername-error" className="mt-1 text-sm text-red-600">{errors.emailOrUsername.message}</p>}
            </div>

            <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" aria-hidden="true" />
                    </div>
                    <input
                        type="password"
                        id="password"
                        {...register('password')}
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
                        placeholder="••••••••"
                        aria-invalid={errors.password ? "true" : "false"}
                        aria-describedby="password-error"
                    />
                </div>
                {errors.password && <p id="password-error" className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
            </div>

            <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
            >
                <LogIn className="mr-2 h-5 w-5" aria-hidden="true" />
                Sign In
            </button>

            <div className="relative mt-6">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Or continue with</span>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                    type="button"
                    onClick={() => handleOAuthLogin('google')}
                    className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    aria-label="Sign in with Google"
                >
                    <Google className="mr-2 h-5 w-5" aria-hidden="true" />
                    Google
                </button>
                <button
                    type="button"
                    onClick={() => handleOAuthLogin('facebook')}
                    className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    aria-label="Sign in with Facebook"
                >
                    <Facebook className="mr-2 h-5 w-5" aria-hidden="true" />
                    Facebook
                </button>
            </div>
        </form>
    );
}
