"use client";
import { Mail, Lock, Eye, EyeOff, Pill, Loader2 } from "lucide-react";
import { useState } from "react";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Checkbox } from "@/components/ui/checkbox";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  remember: z.boolean().optional(),
});

type LoginValues = z.infer<typeof loginSchema>;

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
    mode: "onSubmit",
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: LoginValues) {
    // Simulate async login call
    // await new Promise((r) => setTimeout(r, 800));

    const data = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/sign-in/email`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      },
    );
    const responseData = await data.json();
    if (responseData.token) {
      localStorage.setItem("token", responseData.token);

      // redirect

      router.push("/dashboard");
    }
    console.log(responseData);
    // console.log(values);
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
              <Pill className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              Welcome Back
            </h1>
            <p className="text-muted-foreground mt-2">
              Sign in to your MediStore account
            </p>
          </div>

          {/* Login Card */}
          <div className="card-elegant p-8 animate-scale-in animation-delay-100">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                {/* Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="animate-fade-in animation-delay-200">
                      <FormLabel className="block text-sm font-medium text-foreground mb-2">
                        Email Address
                      </FormLabel>

                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input
                            type="email"
                            placeholder="Enter your email"
                            className="input-elegant pl-11"
                            autoComplete="email"
                            disabled={isSubmitting}
                            {...field}
                          />
                        </div>
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Password */}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="animate-fade-in animation-delay-300">
                      <FormLabel className="block text-sm font-medium text-foreground mb-2">
                        Password
                      </FormLabel>

                      <FormControl>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            className="input-elegant pl-11 pr-11"
                            autoComplete="current-password"
                            disabled={isSubmitting}
                            {...field}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((s) => !s)}
                            disabled={isSubmitting}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                          >
                            {showPassword ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Remember & Forgot */}
                <div className="flex items-center justify-between animate-fade-in animation-delay-400">
                  <FormField
                    control={form.control}
                    name="remember"
                    render={({ field }) => (
                      <FormItem className="flex items-center gap-2">
                        <FormControl>
                          <Checkbox
                            checked={!!field.value}
                            onCheckedChange={(v) => field.onChange(!!v)}
                            disabled={isSubmitting}
                            className="h-4 w-4 rounded border-border data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                            aria-label="Remember me"
                          />
                        </FormControl>
                        <FormLabel className="text-sm text-muted-foreground cursor-pointer m-0 select-none">
                          Remember me
                        </FormLabel>
                      </FormItem>
                    )}
                  />

                  <a
                    href="/forgot-password"
                    className={`text-sm text-primary hover:underline ${
                      isSubmitting ? "pointer-events-none opacity-60" : ""
                    }`}
                    aria-disabled={isSubmitting}
                  >
                    Forgot password?
                  </a>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full animate-fade-in animation-delay-500 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center justify-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Signing in...
                    </span>
                  ) : (
                    "Sign In"
                  )}
                </button>
              </form>
            </Form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6 animate-fade-in animation-delay-500">
              <div className="flex-1 h-px bg-border" />
              <span className="text-sm text-muted-foreground">
                or continue with
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-4 animate-fade-in animation-delay-500">
              <button
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-border hover:border-primary hover:bg-secondary/50 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span className="text-sm font-medium">Google</span>
              </button>

              <button
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-border hover:border-primary hover:bg-secondary/50 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span className="text-sm font-medium">Facebook</span>
              </button>
            </div>

            {/* Sign Up Link */}
            <p className="text-center text-sm text-muted-foreground mt-6 animate-fade-in animation-delay-500">
              Don&apos;t have an account?{" "}
              <a
                href="/register"
                className={`text-primary font-medium hover:underline ${
                  isSubmitting ? "pointer-events-none opacity-60" : ""
                }`}
                aria-disabled={isSubmitting}
              >
                Sign up
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;

// "use client";
// import Navbar from "@/components/layout/Navbar";
// import Footer from "@/components/layout/Footer";
// import { Mail, Lock, Eye, EyeOff, Pill } from "lucide-react";
// import { useState } from "react";

// const Login = () => {
//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-br from-primary/5 via-background to-accent/5">
//       <main className="flex-1 flex items-center justify-center py-12 px-4">
//         <div className="w-full max-w-md">
//           {/* Logo */}
//           <div className="text-center mb-8 animate-fade-in">
//             <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
//               <Pill className="w-8 h-8 text-primary-foreground" />
//             </div>
//             <h1 className="text-2xl font-display font-bold text-foreground">Welcome Back</h1>
//             <p className="text-muted-foreground mt-2">Sign in to your MediStore account</p>
//           </div>

//           {/* Login Card */}
//           <div className="card-elegant p-8 animate-scale-in animation-delay-100">
//             <form className="space-y-6">
//               {/* Email */}
//               <div className="animate-fade-in animation-delay-200">
//                 <label className="block text-sm font-medium text-foreground mb-2">
//                   Email Address
//                 </label>
//                 <div className="relative">
//                   <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                   <input
//                     type="email"
//                     placeholder="Enter your email"
//                     className="input-elegant pl-11"
//                   />
//                 </div>
//               </div>

//               {/* Password */}
//               <div className="animate-fade-in animation-delay-300">
//                 <label className="block text-sm font-medium text-foreground mb-2">
//                   Password
//                 </label>
//                 <div className="relative">
//                   <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Enter your password"
//                     className="input-elegant pl-11 pr-11"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
//                   >
//                     {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//                   </button>
//                 </div>
//               </div>

//               {/* Remember & Forgot */}
//               <div className="flex items-center justify-between animate-fade-in animation-delay-400">
//                 <label className="flex items-center gap-2 cursor-pointer">
//                   <input type="checkbox" className="w-4 h-4 rounded text-primary border-border focus:ring-primary/20" />
//                   <span className="text-sm text-muted-foreground">Remember me</span>
//                 </label>
//                 <a href="/forgot-password" className="text-sm text-primary hover:underline">
//                   Forgot password?
//                 </a>
//               </div>

//               {/* Submit Button */}
//               <button
//                 type="submit"
//                 className="btn-primary w-full animate-fade-in animation-delay-500"
//               >
//                 Sign In
//               </button>
//             </form>

//             {/* Divider */}
//             <div className="flex items-center gap-4 my-6 animate-fade-in animation-delay-500">
//               <div className="flex-1 h-px bg-border" />
//               <span className="text-sm text-muted-foreground">or continue with</span>
//               <div className="flex-1 h-px bg-border" />
//             </div>

//             {/* Social Login */}
//             <div className="grid grid-cols-2 gap-4 animate-fade-in animation-delay-500">
//               <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-border hover:border-primary hover:bg-secondary/50 transition-all duration-300">
//                 <svg className="w-5 h-5" viewBox="0 0 24 24">
//                   <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                   <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                   <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                   <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//                 </svg>
//                 <span className="text-sm font-medium">Google</span>
//               </button>
//               <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-border hover:border-primary hover:bg-secondary/50 transition-all duration-300">
//                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//                 </svg>
//                 <span className="text-sm font-medium">Facebook</span>
//               </button>
//             </div>

//             {/* Sign Up Link */}
//             <p className="text-center text-sm text-muted-foreground mt-6 animate-fade-in animation-delay-500">
//               Don&apos;t have an account?{" "}
//               <a href="/register" className="text-primary font-medium hover:underline">
//                 Sign up
//               </a>
//             </p>
//           </div>
//         </div>
//       </main>

//     </div>
//   );
// };

// export default Login;
