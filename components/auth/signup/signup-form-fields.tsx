"use client";

import { useEffect, useRef } from "react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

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
  const phoneInputRef = useRef<HTMLDivElement>(null);

  // Replace Saudi Arabia flag with custom image
  useEffect(() => {
    const replaceSaudiFlag = () => {
      if (phoneInputRef.current) {
        const flagImages = phoneInputRef.current.querySelectorAll(
          '.PhoneInputCountryIcon img'
        );
        flagImages.forEach((img) => {
          const imgElement = img as HTMLImageElement;
          if (
            imgElement.src &&
            (imgElement.src.includes('SA') ||
              imgElement.src.includes('sa') ||
              imgElement.src.includes('saudi'))
          ) {
            imgElement.src = '/saudi-arabia-flag.webp';
          }
        });
      }
    };

    // Replace immediately
    replaceSaudiFlag();

    // Also replace after a short delay to catch any delayed rendering
    const timeout = setTimeout(replaceSaudiFlag, 100);

    // Use MutationObserver to watch for DOM changes
    const observer = new MutationObserver(replaceSaudiFlag);
    if (phoneInputRef.current) {
      observer.observe(phoneInputRef.current, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, []);

  const handleInputChange = (field: keyof SignupFormData, value: string) => {
    onFormDataChange({
      ...formData,
      [field]: value,
    });
  };

  return (
    <>
      {/* First Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
          الاسم الأول
        </label>
        <input
          type="text"
          value={formData.firstName}
          onChange={(e) => handleInputChange("firstName", e.target.value)}
          className="w-full h-12 px-4 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#c44c6b]/20 focus:border-[#c44c6b] text-right dark:text-black dark:caret-black"
          placeholder="اكتب هنا"
          required
        />
      </div>

      {/* Last Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
          الاسم الأخير
        </label>
        <input
          type="text"
          value={formData.lastName}
          onChange={(e) => handleInputChange("lastName", e.target.value)}
          className="w-full h-12 px-4 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#c44c6b]/20 focus:border-[#c44c6b] text-right dark:text-black dark:caret-black"
          placeholder="اكتب هنا"
          required
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
          البريد الإلكتروني
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          className="w-full h-12 px-4 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#c44c6b]/20 focus:border-[#c44c6b] text-right dark:text-black dark:caret-black"
          placeholder="اكتب هنا"
          required
        />
      </div>

      {/* Phone Number */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
          رقم الهاتف
        </label>
        <div
          ref={phoneInputRef}
          className="relative [&_.PhoneInput]:w-full [&_.PhoneInputInput]:w-full [&_.PhoneInputInput]:h-12 [&_.PhoneInputInput]:px-4 [&_.PhoneInputInput]:border [&_.PhoneInputInput]:border-gray-200 [&_.PhoneInputInput]:rounded-full [&_.PhoneInputInput]:focus:outline-none [&_.PhoneInputInput]:focus:ring-2 [&_.PhoneInputInput]:focus:ring-[#c44c6b]/20 [&_.PhoneInputInput]:focus:border-[#c44c6b]"
          dir="ltr"
        >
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
      </div>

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
