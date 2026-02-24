// src/components/Header/Login.tsx
// Öňki Login.tsx-iň doly täze wersiýasy
// Zustand + React Query bilen işleýär

import { useState } from 'react'
import { FaUserCircle, FaSignOutAlt } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import { useStore } from '../../store/useStore'
import { useLogin, useRegister } from '../../hooks/useApi'
import Input from './Input'

// -------- POPUP KOMPONENTI (içki) --------
function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}) {
  if (!open) return null
  return (
    <>
      {/* Arkaplan */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
      />
      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-xl shadow-2xl w-[360px] p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-500 text-2xl leading-none"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </>
  )
}

// -------- TAB SAÝLAÝJY --------
function Tabs({
  active,
  setActive,
}: {
  active: 'phone' | 'email'
  setActive: (v: 'phone' | 'email') => void
}) {
  return (
    <div className="flex rounded-lg overflow-hidden border border-gray-200 mb-4">
      {(['phone', 'email'] as const).map((tab) => (
        <button
          key={tab}
          onClick={() => setActive(tab)}
          className={
            'flex-1 py-2 text-sm font-semibold transition-colors ' +
            (active === tab
              ? 'bg-[#be2617] text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
          }
        >
          {tab === 'phone' ? 'Telefon' : 'Email'}
        </button>
      ))}
    </div>
  )
}

// -------- ESASY KOMPONENT --------
export default function Login() {
  const { t } = useTranslation()
  const { isLoggedIn, user, login, logout } = useStore()
  const loginMutation = useLogin()
  const registerMutation = useRegister()

  const [modal, setModal] = useState<'none' | 'login' | 'signup' | 'forget'>('none')
  const [tab, setTab] = useState<'phone' | 'email'>('phone')
  const [isHover, setIsHover] = useState(false)
  const [error, setError] = useState('')

  // Form maglumatlar
  const [loginData, setLoginData] = useState({ phone: '', email: '', password: '' })
  const [signupData, setSignupData] = useState({ name: '', phone: '', email: '', password: '', confirm: '' })
  const [forgetVal, setForgetVal] = useState('')

  const handleLoginData = (e: React.ChangeEvent<HTMLInputElement>) =>
    setLoginData({ ...loginData, [e.target.name]: e.target.value })

  const handleSignupData = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSignupData({ ...signupData, [e.target.name]: e.target.value })

  // ---- LOGIN ----
  const handleLogin = async () => {
    setError('')
    try {
      const payload = {
        [tab]: tab === 'phone' ? loginData.phone : loginData.email,
        password: loginData.password,
      }
      const result = await loginMutation.mutateAsync(payload)
      login(result.user ?? result) // backend { user, token } ýa-da diňe user
      setModal('none')
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Ýalňyşlyk! Täzeden synanyşyň.')
    }
  }

  // ---- SIGNUP ----
  const handleSignup = async () => {
    setError('')
    if (signupData.password !== signupData.confirm) {
      setError('Açar sözler deň däl!')
      return
    }
    try {
      const payload = {
        name: signupData.name,
        [tab]: tab === 'phone' ? signupData.phone : signupData.email,
        password: signupData.password,
      }
      const result = await registerMutation.mutateAsync(payload)
      login(result.user ?? result)
      setModal('none')
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Ýalňyşlyk! Täzeden synanyşyň.')
    }
  }

  // ---- EÝÝÄM GİREN BOLSA ----
  if (isLoggedIn && user) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-white text-sm font-semibold hidden md:block">{user.name}</span>
        <button
          onClick={logout}
          title="Çyk"
          className="text-white hover:text-[#be2617] transition-colors"
        >
          <FaSignOutAlt size={24} />
        </button>
      </div>
    )
  }

  return (
    <>
      {/* PROFIL İKONY */}
      <div
        onClick={() => setModal('login')}
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'all 0.3s' }}
      >
        <FaUserCircle
          size={32}
          style={{ color: isHover ? '#be2617' : 'white', transition: 'color 0.3s' }}
        />
      </div>

      {/* ===== LOGIN MODALY ===== */}
      <Modal open={modal === 'login'} onClose={() => setModal('none')} title={t('login')}>
        <Tabs active={tab} setActive={setTab} />

        {tab === 'phone' ? (
          <div className="mb-3">
            <Input regex={/^(6[0-5]|71)\d{6}$/} name="phone" label="phone" type="number"
              defaultValue="+993" onChange={handleLoginData} value={loginData.phone} />
          </div>
        ) : (
          <div className="mb-3">
            <Input name="email" label="email" type="email"
              onChange={handleLoginData} value={loginData.email} />
          </div>
        )}

        <div className="mb-3">
          <Input name="password" label="password" type="password"
            onChange={handleLoginData} value={loginData.password} />
        </div>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <div className="text-right mb-3">
          <button
            onClick={() => setModal('forget')}
            className="text-gray-400 text-xs hover:text-gray-600"
          >
            Açar sözümi unutdym
          </button>
        </div>

        <button
          onClick={handleLogin}
          disabled={loginMutation.isPending}
          className="w-full py-2 bg-[#be2617] text-white font-bold rounded hover:opacity-80 disabled:opacity-50 transition"
        >
          {loginMutation.isPending ? 'Garaşyň...' : t('login')}
        </button>

        <div className="text-center mt-3 text-sm text-gray-500">
          Hasabyňyz ýokmy?{' '}
          <button onClick={() => setModal('signup')} className="text-[#be2617] font-semibold">
            Agza boluň
          </button>
        </div>
      </Modal>

      {/* ===== SIGNUP MODALY ===== */}
      <Modal open={modal === 'signup'} onClose={() => setModal('none')} title="Agza bol">
        <Tabs active={tab} setActive={setTab} />

        <div className="mb-3">
          <Input name="name" label="Adyňyz" type="text"
            onChange={handleSignupData} value={signupData.name} />
        </div>

        {tab === 'phone' ? (
          <div className="mb-3">
            <Input regex={/^(6[0-5]|71)\d{6}$/} name="phone" label="phone" type="number"
              defaultValue="+993" onChange={handleSignupData} value={signupData.phone} />
          </div>
        ) : (
          <div className="mb-3">
            <Input name="email" label="email" type="email"
              onChange={handleSignupData} value={signupData.email} />
          </div>
        )}

        <div className="mb-3">
          <Input name="password" label="password" type="password"
            onChange={handleSignupData} value={signupData.password} />
        </div>

        <div className="mb-3">
          <Input name="confirm" label="Açar sözi tassykla" type="password"
            onChange={handleSignupData} value={signupData.confirm} />
        </div>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <button
          onClick={handleSignup}
          disabled={registerMutation.isPending}
          className="w-full py-2 bg-[#be2617] text-white font-bold rounded hover:opacity-80 disabled:opacity-50 transition"
        >
          {registerMutation.isPending ? 'Garaşyň...' : 'Agza bol'}
        </button>

        <div className="text-center mt-3 text-sm text-gray-500">
          Eýýäm hasabyňyz barmy?{' '}
          <button onClick={() => setModal('login')} className="text-[#be2617] font-semibold">
            Içeri giriň
          </button>
        </div>
      </Modal>

      {/* ===== FORGET PASSWORD MODALY ===== */}
      <Modal open={modal === 'forget'} onClose={() => setModal('none')} title="Açar sözi dikelt">
        <Tabs active={tab} setActive={setTab} />

        {tab === 'phone' ? (
          <div className="my-4">
            <Input name="forget" label="phone" type="number" defaultValue="+993"
              onChange={(e) => setForgetVal(e.target.value)} value={forgetVal} />
          </div>
        ) : (
          <div className="my-4">
            <Input name="forget" label="email" type="email"
              onChange={(e) => setForgetVal(e.target.value)} value={forgetVal} />
          </div>
        )}

        <button className="w-full py-2 bg-[#be2617] text-white font-bold rounded hover:opacity-80 transition">
          Kod iberiň
        </button>
      </Modal>
    </>
  )
}
