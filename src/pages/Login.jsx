import { Mail, Lock } from "lucide-react";
import logo from "../assets/WhatsApp_Image_2026-02-14_at_6.55.42_PM-removebg-preview.png";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { schema } from "../Schema/LoginSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const Login = () => {
    const [apiError, setApiError] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

    const {
        handleSubmit,
        register,
        formState: { errors }
    } = useForm({
        defaultValues: {
            email: '',
            password: ''
        },
        resolver: zodResolver(schema),
        mode: "onBlur"
    })

    const signIn = (userData) => {
        setApiError(null)
        setIsLoading(true)

        console.log(userData)

        setTimeout(() => {
            setIsLoading(false)

        }, 1000)
    }

    return (
        <div className="min-h-screen  flex items-center justify-center px-4" style={{background:'#eff1f4'}}>

            <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

                {/* LEFT SIDE */}
                <div className="hidden md:block text-black">
                    <img src={logo} alt="VibeUX Logo" className="w-50 mb-6 -ml-10" />
                    <h1 className="text-4xl font-bold mb-4">VibeUX</h1>
                    <p className="text-lg opacity-90 leading-relaxed">
                        AI Powered UX Assistant <br />
                        Design smarter. Build faster.
                    </p>
                </div>

                {/* FORM CARD */}
                <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md mx-auto">

                    {/* Mobile Logo */}
                    <div className="md:hidden text-center mb-6">
                        <img src={logo} alt="VibeUX Logo" className="w-20 mx-auto mb-2" />
                        <h2 className="text-2xl font-bold">VibeUX</h2>
                    </div>

                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                        Welcome Back 👋
                    </h3>
                    <p className="text-gray-500 mb-6">
                        Login to continue
                    </p>

                    {/* API ERROR */}
                    {apiError && (
                        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">
                            {apiError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit(signIn)} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                            </label>
                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="email"
                                    placeholder="you@example.com"
                                    {...register("email")}
                                    className={`w-full pl-10 pr-4 py-2 border rounded-lg 
                    focus:outline-none focus:ring-2 
                    ${errors.email
                                            ? "border-red-500 focus:ring-red-500"
                                            : "border-gray-300 focus:ring-indigo-500"
                                        }`}
                                />
                            </div>

                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    {...register("password")}
                                    className={`w-full pl-10 pr-4 py-2 border rounded-lg 
                    focus:outline-none focus:ring-2 
                    ${errors.password
                                            ? "border-red-500 focus:ring-red-500"
                                            : "border-gray-300 focus:ring-indigo-500"
                                        }`}
                                />
                            </div>

                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Remember + Forgot */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 text-gray-600">
                                <input type="checkbox" className="rounded" />
                                Remember me
                            </label>
                            <button
                                type="button"
                                className="text-indigo-600 hover:underline"
                            >
                                Forgot password?
                            </button>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-linear-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg font-medium
              hover:scale-[1.02] transition-transform disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isLoading ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 mt-6">
                        Don’t have an account?{" "}
                        <Link to={'/register'} className="text-indigo-600 hover:underline cursor-pointer">
                            Sign up
                        </Link>
                    </p>
                </div>

            </div>
        </div>
    )
}


export default Login;
