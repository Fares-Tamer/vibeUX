

import { Mail, Lock, User } from "lucide-react";
import logo from "../assets/WhatsApp_Image_2026-02-14_at_6.55.42_PM-removebg-preview.png";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "../Schema/RegisterSchema";
import { registerApi } from "../Services/AuthServices";

const Register = () => {
    const [apiError, setApiError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()
    const { handleSubmit, register, formState: { errors } } = useForm({
        defaultValues: {
            name: '',
            email: '',
            password: '',
            password_confirmation: '',
        },
        resolver: zodResolver(schema),
        mode: 'onBlur'
    })




    const signUp = async(userData) => {
        setApiError(null)
        setIsLoading(true)

        const response = await registerApi(userData) 
        console.log(response)

        setTimeout(() => {
            setIsLoading(false)

        }, 1000)
    }
    return (
        <div className="min-h-screen flex items-center justify-center px-4" style={{background:"#eff1f4"}}>

            <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

                {/* LEFT SIDE (Branding) */}
                <div className="hidden md:block text-black">
                    <img src={logo} alt="VibeUX Logo" className="w-50 mb-6 -ml-10" />
                    <h1 className="text-4xl font-bold mb-4">
                        VibeUX
                    </h1>
                    <p className="text-lg opacity-90 leading-relaxed ">
                        AI Powered UX Assistant <br />
                        Start designing smarter today.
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
                        Create your account 🚀
                    </h3>
                    <p className="text-gray-500 mb-6">
                        Get started with AI-powered UX insights
                    </p>

                    <form onSubmit={handleSubmit(signUp)} className="space-y-5">

                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name
                            </label>
                            <div className="relative">
                                <User
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className={`w-full pl-10 pr-4 py-2 border rounded-lg 
                    focus:outline-none focus:ring-2 
                    ${errors.name
                                            ? "border-red-500 focus:ring-red-500"
                                            : "border-gray-300 focus:ring-indigo-500"
                                        }`}
                                        {...register("name")}
                                />

                            </div>
                            {errors.name && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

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
                                    className={`w-full pl-10 pr-4 py-2 border rounded-lg 
                    focus:outline-none focus:ring-2 
                    ${errors.email
                                            ? "border-red-500 focus:ring-red-500"
                                            : "border-gray-300 focus:ring-indigo-500"
                                        }`}
                                    {...register("email")}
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
                                    className={`w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.password ? "border-red-500 focus:ring-red-500"
                                            : "border-gray-300 focus:ring-indigo-500"}`}
                                    {...register("password")}
                                />
                            </div>
                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password.message}
                                </p> 
                            )}
                        </div> 

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    {...register("password_confirmation")}
                                />
                            </div>
                            {errors.password_confirmation && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password_confirmation.message}
                                </p>
                            )} 
                        </div> 

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full bg-linear-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg font-medium
              hover:scale-[1.02] transition-transform disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={isLoading} 
                        >
                            {isLoading?'Sign Up...':'Create Account'}
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 mt-6">
                        Already have an account?{" "}
                        <Link to={'/login'} className="text-indigo-600 hover:underline cursor-pointer">
                            Login
                        </Link>
                    </p>
                </div>

            </div>
        </div>
    )
}

export default Register
