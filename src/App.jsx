import React from 'react'
import LikeCounter from './components/LikeCounter'

export default function App(){
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900 p-6">
      <div className="w-full max-w-md">
        <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/8">
          <h1 className="text-center text-white/90 text-2xl font-semibold mb-6">Like Counter</h1>
          <LikeCounter />
          <p className="mt-6 text-center text-sm text-white/60">Made with ❤️ — Try clicking the buttons</p>
        </div>
      </div>
    </div>
  )
}
