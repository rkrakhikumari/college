import React from 'react'
export default function InputField({ label, ...props }){
return (
<label className="block text-sm">
<div className="text-xs text-white/70 mb-2">{label}</div>
<input {...props} className="w-full px-3 py-2 rounded-md bg-white/3 border border-white/6 input-futuristic" />
</label>
)
}