"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [tab, setTab] = useState("login")
  const [resetEmail, setResetEmail] = useState("")
  const [otp, setOtp] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Connect to backend API
    console.log("Login attempt:", formData)
  }

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault()
    setTab("forgot")
  }

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault()
    setTab("otp")
  }

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTab("reset")
  }

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault()
    if (newPassword === confirmPassword) {
      // TODO: Connect to backend API for password reset
      setTab("login")
      setFormData({ ...formData, password: newPassword })
      setNewPassword("")
      setConfirmPassword("")
      setOtp("")
      setResetEmail("")
    } else {
      alert("Passwords do not match")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Background Animations */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-pink-200 to-purple-200 rounded-full opacity-30"
      />
      <motion.div
        animate={{
          rotate: -360,
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 25,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-full opacity-30"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md"
      >
        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <TabsList className="hidden" />
          <TabsContent value="login">
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="flex justify-center mb-6"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">ح</span>
                  </div>
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent"
                >
                  مرحباً بعودتك
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-gray-600 mt-2"
                >
                  سجل دخولك للمتابعة إلى منصة حسني التعليمية
                </motion.p>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
                    <div className="relative">
                      <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="pr-10 h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
                        placeholder="أدخل بريدك الإلكتروني"
                        required
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 1 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">كلمة المرور</label>
                    <div className="relative">
                      <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="pr-10 pl-10 h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
                        placeholder="أدخل كلمة المرور"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    className="flex items-center justify-between"
                  >
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-pink-600 focus:ring-pink-500" />
                      <span className="mr-2 text-sm text-gray-600">تذكرني</span>
                    </label>
                    <button type="button" onClick={() => setTab("forgot")}
                      className="text-sm text-pink-600 hover:text-pink-700 bg-transparent border-0 p-0 m-0">
                      نسيت كلمة المرور؟
                    </button>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.4 }}
                  >
                    <Button
                      type="submit"
                      className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      تسجيل الدخول
                      <ArrowRight className="w-5 h-5 mr-2" />
                    </Button>
                  </motion.div>
                </form>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.6 }}
                  className="mt-8 text-center"
                >
                  <p className="text-gray-600">
                    ليس لديك حساب؟{" "}
                    <Link href="/signup" className="text-pink-600 hover:text-pink-700 font-semibold">
                      إنشاء حساب جديد
                    </Link>
                  </p>
                </motion.div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="forgot">
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-8">
                <h2 className="text-2xl font-bold">استعادة كلمة المرور</h2>
                <p className="text-gray-600 mt-2">أدخل بريدك الإلكتروني لإرسال رمز التحقق</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSendOtp} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
                    <div className="relative">
                      <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        type="email"
                        value={resetEmail}
                        onChange={e => setResetEmail(e.target.value)}
                        className="pr-10 h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
                        placeholder="أدخل بريدك الإلكتروني"
                        required
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold">إرسال رمز التحقق</Button>
                  <Button type="button" variant="ghost" className="w-full" onClick={() => setTab("login")}>العودة لتسجيل الدخول</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="otp">
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-8">
                <h2 className="text-2xl font-bold">أدخل رمز التحقق</h2>
                <p className="text-gray-600 mt-2">أدخل الرمز المرسل إلى بريدك الإلكتروني</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleOtpSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">رمز التحقق</label>
                    <Input
                      type="text"
                      value={otp}
                      onChange={e => setOtp(e.target.value)}
                      className="h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
                      placeholder="أدخل رمز التحقق"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold">تأكيد</Button>
                  <Button type="button" variant="ghost" className="w-full" onClick={() => setTab("forgot")}>إعادة إرسال الرمز</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="reset">
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-8">
                <h2 className="text-2xl font-bold">إعادة تعيين كلمة المرور</h2>
                <p className="text-gray-600 mt-2">أدخل كلمة المرور الجديدة مرتين</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleResetPassword} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">كلمة المرور الجديدة</label>
                    <Input
                      type="password"
                      value={newPassword}
                      onChange={e => setNewPassword(e.target.value)}
                      className="h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
                      placeholder="أدخل كلمة المرور الجديدة"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">تأكيد كلمة المرور</label>
                    <Input
                      type="password"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      className="h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
                      placeholder="أعد إدخال كلمة المرور"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold">تغيير كلمة المرور وتسجيل الدخول</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  )
}
