import { useState } from 'react'
import { User, Phone, LogOut, CheckCircle } from 'lucide-react'
import { useNotificationStore } from '../store/store'

export default function Profile() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [step, setStep] = useState('phone') // 'phone' yoki 'verify'
  const [phoneNumber, setPhoneNumber] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [generatedCode, setGeneratedCode] = useState('')
  const [userProfile, setUserProfile] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const { addNotification } = useNotificationStore()

  const handleSendCode = () => {
    if (!phoneNumber.trim()) {
      addNotification('Telefon raqamini kiriting!', 'error')
      return
    }

    if (phoneNumber.length < 9) {
      addNotification('Telefon raqami noto\'g\'ri!', 'error')
      return
    }

    setIsLoading(true)
    
    // Tasodifiy 4 raqamli kod yaratish
    const code = Math.floor(1000 + Math.random() * 9000).toString()
    setGeneratedCode(code)
    
    // Simulyatsiya: SMS kod yuborish
    setTimeout(() => {
      setIsLoading(false)
      setStep('verify')
      addNotification(`SMS kod yuborildi: ${code}`, 'success')
    }, 1500)
  }

  const handleVerifyCode = () => {
    if (!verificationCode.trim()) {
      addNotification('Tasdiqlash kodini kiriting!', 'error')
      return
    }

    if (verificationCode !== generatedCode) {
      addNotification('Kod noto\'g\'ri!', 'error')
      return
    }

    setIsLoading(true)
    
    setTimeout(() => {
      setIsLoading(false)
      setUserProfile({
        phoneNumber: phoneNumber,
        joinDate: new Date().toLocaleDateString('uz-UZ'),
        orders: 0,
        totalSpent: 0
      })
      setIsLoggedIn(true)
      setStep('phone')
      setPhoneNumber('')
      setVerificationCode('')
      addNotification('Profil muvaffaqiyatli yaratildi!', 'success')
    }, 1500)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserProfile(null)
    setPhoneNumber('')
    setVerificationCode('')
    setGeneratedCode('')
    addNotification('Profildan chiqildi', 'success')
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 py-8 sm:py-12 px-2 sm:px-4">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">Profil</h1>
            <p className="text-gray-600 dark:text-gray-400">Telefon raqam orqali kirish</p>
          </div>

          {/* Login Card */}
          <div className="card p-6 sm:p-8 bg-white dark:bg-gray-900 shadow-xl">
            {step === 'phone' ? (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-3">Telefon raqamingiz</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-gray-600 dark:text-gray-400 font-semibold">+998</span>
                    <input
                      type="tel"
                      placeholder="90 123 45 67"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                      maxLength="9"
                      className="input-field pl-16 text-lg tracking-wider"
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2">
                    Tasdiqlash kodi SMS orqali yuboriladi
                  </p>
                </div>

                <button
                  onClick={handleSendCode}
                  disabled={isLoading}
                  className="w-full btn-primary py-3 sm:py-3.5 font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Yuborilmoqda...' : 'Kod yuborish'}
                </button>

                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <p className="text-xs sm:text-sm text-blue-900 dark:text-blue-100">
                    <strong>Demo:</strong> Kod yuborilgandan keyin ekranda ko'rinadi
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-3">Tasdiqlash kodi</label>
                  <input
                    type="text"
                    placeholder="0000"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                    maxLength="4"
                    className="input-field text-center text-4xl tracking-widest font-bold"
                  />
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2 text-center">
                    +998 {phoneNumber} ga yuborilgan kod
                  </p>
                </div>

                <button
                  onClick={handleVerifyCode}
                  disabled={isLoading}
                  className="w-full btn-primary py-3 sm:py-3.5 font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Tekshirilmoqda...' : 'Tasdiqlash'}
                </button>

                <button
                  onClick={() => {
                    setStep('phone')
                    setPhoneNumber('')
                    setVerificationCode('')
                  }}
                  className="w-full btn-secondary py-3 sm:py-3.5 font-semibold"
                >
                  Orqaga
                </button>
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className="mt-8 text-center text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            <p>Birinchi marta kirish? Avtomatik profil yaratiladi</p>
          </div>
        </div>
      </div>
    )
  }

  // Profile Page
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 py-8 sm:py-12 px-2 sm:px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="card p-6 sm:p-8 bg-gradient-to-r from-primary to-blue-600 text-white mb-6 sm:mb-8 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">Mening Profilim</h1>
                <p className="text-blue-100">Xush kelibsiz!</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="bg-white/20 hover:bg-white/30 p-2 sm:p-3 rounded-lg transition"
            >
              <LogOut className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        {/* Profile Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Phone */}
          <div className="card p-4 sm:p-6 border-l-4 border-primary">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-sm sm:text-base">Telefon raqam</h3>
            </div>
            <p className="text-lg sm:text-xl font-bold text-primary">+998 {userProfile.phoneNumber}</p>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2">Tasdiqlangan</p>
          </div>

          {/* Join Date */}
          <div className="card p-4 sm:p-6 border-l-4 border-green-500">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-sm sm:text-base">Ro'yxatdan o'tgan sana</h3>
            </div>
            <p className="text-lg sm:text-xl font-bold">{userProfile.joinDate}</p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="card p-4 sm:p-6 text-center bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/10">
            <p className="text-3xl sm:text-4xl font-bold text-primary mb-2">{userProfile.orders}</p>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Buyurtmalar</p>
          </div>
          <div className="card p-4 sm:p-6 text-center bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-900/10">
            <p className="text-3xl sm:text-4xl font-bold text-green-600 mb-2">{userProfile.totalSpent.toLocaleString('uz-UZ')}</p>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Jami xarajat</p>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 sm:space-y-4">
          <button className="w-full card p-4 sm:p-5 text-left hover:shadow-lg transition border-l-4 border-primary">
            <h3 className="font-semibold mb-1">Mening buyurtmalarim</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Barcha buyurtmalarni ko'ring</p>
          </button>
          <button className="w-full card p-4 sm:p-5 text-left hover:shadow-lg transition border-l-4 border-accent">
            <h3 className="font-semibold mb-1">Sevimli mahsulotlar</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Saqlangan mahsulotlar</p>
          </button>
          <button className="w-full card p-4 sm:p-5 text-left hover:shadow-lg transition border-l-4 border-green-500">
            <h3 className="font-semibold mb-1">Manzillar</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Yetkazib berish manzillari</p>
          </button>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full mt-8 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 py-3 sm:py-4 rounded-lg font-semibold hover:bg-red-100 dark:hover:bg-red-900/30 transition"
        >
          Profildan chiqish
        </button>
      </div>
    </div>
  )
}
