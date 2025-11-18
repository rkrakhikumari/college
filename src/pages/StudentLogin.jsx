import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import NeonButton from '../components/NeonButton'


export default function StudentLogin(){
const [roll, setRoll] = useState('')
const [password, setPassword] = useState('')
const nav = useNavigate()


function login(){
sessionStorage.setItem('role','student')
sessionStorage.setItem('user', roll || 'student')
nav('/student/dashboard')
}


return (
<div className="max-w-2xl mx-auto">
<div className="glass p-8 rounded-2xl">
<h1 className="text-2xl font-bold mb-2">Student Login</h1>
<p className="text-sm text-white/70 mb-6">Enter your roll number or email to continue.</p>


<div className="grid gap-4">
<input value={roll} onChange={e=>setRoll(e.target.value)} placeholder="Roll number or email" className="px-4 py-3 rounded-md bg-white/3 border border-white/6" />
<input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="px-4 py-3 rounded-md bg-white/3 border border-white/6" />


<div className="flex justify-between items-center mt-2">
<div className="text-sm text-white/60">Don't have account? Ask admin</div>
<NeonButton onClick={login}>Login</NeonButton>
</div>
</div>
</div>
</div>
)
}

