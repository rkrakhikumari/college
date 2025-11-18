import React from 'react'
import { loadPapers } from '../services/storage'


export default function StudentDashboard(){
const papers = loadPapers()
return (
<div className="max-w-4xl mx-auto grid gap-4">
<h2 className="text-xl font-bold">Available Papers</h2>
<div className="grid gap-3">
{papers.length===0 && <div className="glass p-4 rounded-md">No papers generated yet.</div>}
{papers.map(p=> (
<div key={p.id} className="glass p-4 rounded-md">
<div className="flex justify-between items-center">
<div>
<div className="font-semibold">{p.title}</div>
<div className="text-xs text-white/60">{new Date(p.createdAt).toLocaleString()}</div>
</div>
<div className="text-sm text-white/70">{p.questions.length} questions</div>
</div>
</div>
))}
</div>
</div>
)
}