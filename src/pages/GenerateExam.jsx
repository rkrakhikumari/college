import React, { useEffect, useState } from 'react'
import { loadQuestions, createPaper } from '../services/storage'
import NeonButton from '../components/NeonButton'


export default function GenerateExam(){
const [subject, setSubject] = useState('Mathematics')
const [count, setCount] = useState(5)
const [difficultyMix, setDifficultyMix] = useState({ Easy:50, Medium:30, Hard:20 })
const [preview, setPreview] = useState(null)


useEffect(()=>{
// clamp counts
if(count<1) setCount(1)
},[count])


function pickQuestions(){
const bank = loadQuestions().filter(q=> q.subject===subject)
if(bank.length===0){ alert('No questions for subject'); return }


// compute desired counts
const easyN = Math.round((difficultyMix.Easy/100)*count)
const medN = Math.round((difficultyMix.Medium/100)*count)
const hardN = count - easyN - medN


const pick = (arr,n)=> {
const copy = [...arr]
const out = []
while(out.length<n && copy.length){
const idx = Math.floor(Math.random()*copy.length)
out.push(copy.splice(idx,1)[0])
}
return out
}


const easy = pick(bank.filter(q=> q.difficulty==='Easy'), easyN)
const med = pick(bank.filter(q=> q.difficulty==='Medium'), medN)
const hard = pick(bank.filter(q=> q.difficulty==='Hard'), hardN)


const final = [...easy,...med,...hard]
return final
}


function generate(){
const qs = pickQuestions()
if(!qs || qs.length===0) return
const paper = createPaper({ title: `${subject} - Exam ${new Date().toLocaleString()}`, subject, questions: qs })
setPreview(paper)
}

return (
<div className="max-w-4xl mx-auto grid gap-6">
<div className="glass p-6 rounded-2xl">
<h2 className="text-lg font-bold">Generate Exam Paper</h2>
<div className="grid md:grid-cols-2 gap-4 mt-4">
<div>
<label className="text-xs text-white/70">Subject</label>
<select value={subject} onChange={e=>setSubject(e.target.value)} className="w-full p-2 rounded-md bg-white/3 border border-white/6">
<option>Mathematics</option>
<option>Physics</option>
<option>Computer Science</option>
<option>English</option>
</select>
</div>


<div>
<label className="text-xs text-white/70">No. of Questions</label>
<input type="number" value={count} onChange={e=>setCount(Number(e.target.value))} className="w-full p-2 rounded-md bg-white/3 border border-white/6" />
</div>


<div className="md:col-span-2">
<label className="text-xs text-white/70">Difficulty Mix % (must sum to ~100)</label>
<div className="grid grid-cols-3 gap-2 mt-2">
<input type="number" value={difficultyMix.Easy} onChange={e=>setDifficultyMix({...difficultyMix, Easy: Number(e.target.value)})} className="p-2 rounded-md bg-white/3 border border-white/6" />
<input type="number" value={difficultyMix.Medium} onChange={e=>setDifficultyMix({...difficultyMix, Medium: Number(e.target.value)})} className="p-2 rounded-md bg-white/3 border border-white/6" />
<input type="number" value={difficultyMix.Hard} onChange={e=>setDifficultyMix({...difficultyMix, Hard: Number(e.target.value)})} className="p-2 rounded-md bg-white/3 border border-white/6" />
</div>
</div>


<div className="md:col-span-2 flex justify-end">
<NeonButton onClick={generate}>Generate Exam Paper</NeonButton>
</div>
</div>
</div>


{preview && (
<div className="glass p-6 rounded-2xl">
<h3 className="font-semibold">Preview: {preview.title}</h3>
<div className="mt-4 grid gap-3">
{preview.questions.map((q,idx)=> (
<div key={idx} className="p-3 bg-white/3 rounded-md">
<div className="font-medium">{idx+1}. {q.question}</div>
<div className="mt-2 grid grid-cols-1 gap-1 text-sm">
{q.options.map((o,i)=> <div key={i}>{String.fromCharCode(65+i)}. {o}</div>)}
</div>
</div>
))}
</div>
</div>
)}
</div>
)
}