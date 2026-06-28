'use client';

import { useState } from 'react';

interface FormData {
    name: string;
    email: string;
    phone: string;
    expertise: string;
    message: string;
}

const initialFormData: FormData = {
    name: '',
    email: '',
    phone: '',
    expertise: '',
    message: '',
};

const expertiseOptions = [
    { value: '', label: 'اختر مجال التطوع' },
    { value: 'teacher', label: 'معلم / مدرس' },
    { value: 'content', label: 'كاتب محتوى' },
    { value: 'designer', label: 'مصمم جرافيك' },
    { value: 'developer', label: 'مبرمج / مطور' },
    { value: 'video', label: 'مونتاج فيديو' },
    { value: 'voice', label: 'تعليق صوتي' },
    { value: 'other', label: 'مجال آخر' },
];

interface VolunteerFormProps {
    theme?: 'light' | 'dark';
}

export default function VolunteerForm({ theme = 'light' }: VolunteerFormProps) {
    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errors, setErrors] = useState<Partial<FormData>>({});
    const [submitError, setSubmitError] = useState('');

    const validateForm = (): boolean => {
        const newErrors: Partial<FormData> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'الاسم مطلوب';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'البريد الإلكتروني مطلوب';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'البريد الإلكتروني غير صحيح';
        }

        if (!formData.expertise) {
            newErrors.expertise = 'يرجى اختيار مجال التطوع';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);
        setSubmitError('');

        try {
            const res = await fetch('/api/volunteer', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error('Server error');

            setIsSubmitted(true);
            setFormData(initialFormData);
        } catch {
            setSubmitError('حدث خطأ أثناء الإرسال، يرجى المحاولة مجددًا');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name as keyof FormData]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const isDark = theme === 'dark';

    const bgClass = isDark ? 'bg-white/5 backdrop-blur-md border-white/10 text-white' : 'bg-white border-gray-100 text-gray-900 shadow-xl';
    const labelClass = isDark ? 'text-white/90' : 'text-gray-700';
    const inputBgClass = isDark ? 'bg-white/10 border-white/20 text-white placeholder-white/40 focus:bg-white/15' : 'bg-white border-gray-300 focus:bg-white';
    const selectBgClass = isDark ? 'bg-[#2a2a2a] border-white/20 text-white focus:bg-[#333]' : 'bg-white border-gray-300 focus:bg-white';

    if (isSubmitted) {
        return (
            <div className={`${bgClass} rounded-2xl p-8 md:p-12 text-center border relative overflow-hidden h-full flex flex-col justify-center`}>
                <div className="w-20 h-20 mx-auto bg-emerald-500 rounded-full flex items-center justify-center mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>

                <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    شكراً لتسجيلك!
                </h3>

                <p className={`text-lg mb-6 ${isDark ? 'text-white/80' : 'text-gray-600'}`}>
                    تم استلام طلبك بنجاح. سنتواصل معك قريباً على البريد الإلكتروني المسجل.
                </p>

                <button
                    onClick={() => setIsSubmitted(false)}
                    className="inline-flex items-center justify-center gap-2 bg-[#bf8d34] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#a67a2d] transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    تسجيل متطوع آخر
                </button>
            </div>
        );
    }

    return (
        <div className={`${bgClass} rounded-2xl border overflow-hidden relative`}>
            {/* Gold accent bar */}
            <div className="h-2 bg-gradient-to-r from-[#bf8d34] via-[#d4af37] to-[#99151f]"></div>

            <form onSubmit={handleSubmit} className="p-8 md:p-10">
                {/* Name Field */}
                <div className="mb-6">
                    <label htmlFor="name" className={`block text-sm font-semibold mb-2 ${labelClass}`}>
                        الاسم الكامل <span className="text-[#bf8d34]">*</span>
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500' : ''} focus:border-[#bf8d34] focus:ring-2 focus:ring-[#bf8d34]/20 outline-none transition-all ${inputBgClass}`}
                        placeholder="أدخل اسمك الكامل"
                    />
                    {errors.name && (
                        <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                    )}
                </div>

                {/* Email Field */}
                <div className="mb-6">
                    <label htmlFor="email" className={`block text-sm font-semibold mb-2 ${labelClass}`}>
                        البريد الإلكتروني <span className="text-[#bf8d34]">*</span>
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : ''} focus:border-[#bf8d34] focus:ring-2 focus:ring-[#bf8d34]/20 outline-none transition-all ${inputBgClass}`}
                        placeholder="example@email.com"
                        dir="ltr"
                    />
                    {errors.email && (
                        <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                    )}
                </div>

                {/* Phone Field */}
                <div className="mb-6">
                    <label htmlFor="phone" className={`block text-sm font-semibold mb-2 ${labelClass}`}>
                        رقم الهاتف <span className="text-[#bf8d34] opacity-70">(اختياري)</span>
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border focus:border-[#bf8d34] focus:ring-2 focus:ring-[#bf8d34]/20 outline-none transition-all ${inputBgClass}`}
                        placeholder="+967 XXX XXX XXX"
                        dir="ltr"
                    />
                </div>

                {/* Expertise Field */}
                <div className="mb-6">
                    <label htmlFor="expertise" className={`block text-sm font-semibold mb-2 ${labelClass}`}>
                        مجال التطوع <span className="text-[#bf8d34]">*</span>
                    </label>
                    <select
                        id="expertise"
                        name="expertise"
                        value={formData.expertise}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.expertise ? 'border-red-500' : ''} focus:border-[#bf8d34] focus:ring-2 focus:ring-[#bf8d34]/20 outline-none transition-all ${selectBgClass}`}
                    >
                        {expertiseOptions.map(option => (
                            <option key={option.value} value={option.value} className={isDark ? "bg-[#2a2a2a] text-white" : ""}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    {errors.expertise && (
                        <p className="mt-1 text-sm text-red-400">{errors.expertise}</p>
                    )}
                </div>

                {/* Message Field */}
                <div className="mb-8">
                    <label htmlFor="message" className={`block text-sm font-semibold mb-2 ${labelClass}`}>
                        رسالة قصيرة <span className="text-[#bf8d34] opacity-70">(اختياري)</span>
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        className={`w-full px-4 py-3 rounded-lg border focus:border-[#bf8d34] focus:ring-2 focus:ring-[#bf8d34]/20 outline-none transition-all resize-none ${inputBgClass}`}
                        placeholder="أخبرنا عن نفسك وخبراتك..."
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2
            ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#bf8d34] hover:bg-[#a67a2d] hover:shadow-lg hover:-translate-y-1 text-white'}`}
                >
                    {isSubmitting ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            جاري الإرسال...
                        </>
                    ) : (
                        'تأكيد الانضمام'
                    )}
                </button>

                {submitError && (
                    <p className="mt-3 text-sm text-red-400 text-center">{submitError}</p>
                )}
            </form>
        </div>
    );
}
