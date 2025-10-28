"use client";

import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, Mail, Lock, User, Phone } from "lucide-react";
import { useState } from "react";
import PhoneInput from "react-phone-number-input";
import { SpamFolderTip } from "../spam-folder-tip";

export interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  // password: string;
  // confirmPassword: string;
}

interface SignupFormFieldsProps {
  formData: SignupFormData;
  onFormDataChange: (data: SignupFormData) => void;
}

export function SignupFormFields({
  formData,
  onFormDataChange,
}: SignupFormFieldsProps) {
  // const [showPassword, setShowPassword] = useState(false);
  // const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (field: keyof SignupFormData, value: string) => {
    onFormDataChange({
      ...formData,
      [field]: value,
    });
  };

  return (
    <>
      {/* First Name */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <label className="block text-sm font-medium text-gray-700 mb-2">
          الاسم الأول
        </label>
        <div className="relative">
          <User className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            value={formData.firstName}
            onChange={(e) => handleInputChange("firstName", e.target.value)}
            className="pr-10 h-12 border-gray-200 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
            placeholder="أدخل اسمك الأول"
            required
          />
        </div>
      </motion.div>

      {/* Last Name */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.1 }}
      >
        <label className="block text-sm font-medium text-gray-700 mb-2">
          الاسم الأخير
        </label>
        <div className="relative">
          <User className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            value={formData.lastName}
            onChange={(e) => handleInputChange("lastName", e.target.value)}
            className="pr-10 h-12 border-gray-200 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
            placeholder="أدخل اسمك الأخير"
            required
          />
        </div>
      </motion.div>

      {/* Email */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.3 }}
      >
        <label className="block text-sm font-medium text-gray-700 mb-2">
          البريد الإلكتروني
        </label>
        <div className="relative">
          <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            className="pr-10 h-12 border-gray-200 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
            placeholder="أدخل بريدك الإلكتروني"
            required
          />
        </div>
      </motion.div>

      {/* Phone Number */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.4 }}
      >
        <label className="block text-sm font-medium text-gray-700 mb-2">
          رقم الهاتف
        </label>
        <div className="relative" dir="ltr">
          <PhoneInput
            international
            countryCallingCodeEditable={false}
            defaultCountry="SA"
            value={
              formData.phoneNumber ? `+${formData.phoneNumber}` : undefined
            }
            onChange={(value) => {
              // Remove the + sign and store just the number with country code
              const phoneWithoutPlus = value ? value.replace(/^\+/, "") : "";
              handleInputChange("phoneNumber", phoneWithoutPlus);
            }}
            placeholder="أدخل رقم هاتفك"
          />
        </div>
      </motion.div>

      {/* Password */}
      {/* <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.5 }}
      >
        <label className="block text-sm font-medium text-gray-700 mb-2">
          كلمة المرور
        </label>
        <div className="relative">
          <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            className="pr-10 pl-10 h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
            placeholder="أدخل كلمة المرور"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        </div>
      </motion.div> */}

      {/* Confirm Password */}
      {/* <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.6 }}
      >
        <label className="block text-sm font-medium text-gray-700 mb-2">
          تأكيد كلمة المرور
        </label>
        <div className="relative">
          <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type={showConfirmPassword ? "text" : "password"}
            value={formData.confirmPassword}
            onChange={(e) =>
              handleInputChange("confirmPassword", e.target.value)
            }
            className="pr-10 pl-10 h-12 border-gray-200 focus:border-pink-500 focus:ring-pink-500"
            placeholder="أعد إدخال كلمة المرور"
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showConfirmPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        </div>
      </motion.div> */}
    </>
  );
}
