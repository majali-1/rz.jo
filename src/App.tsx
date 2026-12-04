import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { PrefsProvider } from './contexts/prefs'
import { AppLayout, Guard } from './components/layout'
import { LoadingState } from './components/ui'
const Login = lazy(() => import('./pages/auth/Login').then(m => ({ default: m.Login })))
const Workspace = lazy(() => import('./pages/Workspace').then(m => ({ default: m.Workspace })))
const Customer360 = lazy(() => import('./pages/customers/Customer360').then(m => ({ default: m.Customer360 })))
const Forbidden = lazy(() => import('./pages/system/System').then(m => ({ default: m.Forbidden })))
const NotFound = lazy(() => import('./pages/system/System').then(m => ({ default: m.NotFound })))
export default function App() {
  return <PrefsProvider><BrowserRouter><Suspense fallback={<LoadingState />}><Routes>
    <Route path="/login" element={<Login />} />
    <Route element={<AppLayout />}>
      <Route index element={<Workspace />} />
      <Route path="customers/preview" element={<Guard id="customers"><Customer360 /></Guard>} />
      <Route path="customers/:customerId" element={<Guard id="customers"><Customer360 /></Guard>} />
      <Route path="403" element={<Forbidden />} /><Route path="*" element={<NotFound />} />
    </Route></Routes></Suspense></BrowserRouter></PrefsProvider>
}
