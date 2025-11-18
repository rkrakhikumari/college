import React, { useState } from 'react'
import { addQuestion } from '../services/storage'
import NeonButton from '../components/NeonButton'


export default function AddQuestion(){
const [subject, setSubject] = useState('Mathematics')
const [topic, setTopic] = useState('')
const [difficulty, setDifficulty] = useState('Easy')
const [question, setQuestion] = useState('')
const [options, setOptions] = useState(['','','',''])
const [answer, setAnswer] = useState(0)


function changeOption(i, val){ const copy = [...options]; copy[i]=val; setOptions(copy) }


function save(){
const q = { id: Math.random().toString(36).slice(2,9), subject, topic, difficulty, question, options, answer }
addQuestion(q)
// reset
setTopic(''); setQuestion(''); setOptions(['','','','']); setAnswer(0)
alert('Question added')
}
return (
    <div className="max-w-3xl mx-auto glass p-6 rounded-2xl">
<h2 className="text-xl font-bold mb-4">Add New Question</h2>


<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<div>
<label className="block text-xs text-white/70 mb-1">Subject</label>
<select value={subject} onChange={e=>setSubject(e.target.value)} className="w-full p-2 rounded-md bg-white/3 border border-white/6">
<option>Mathematics</option>
<option>Physics</option>
<option>Computer Science</option>
<option>English</option>
</select>
</div>


<div>
<label className="block text-xs text-white/70 mb-1">Difficulty</label>
<select value={difficulty} onChange={e=>setDifficulty(e.target.value)} className="w-full p-2 rounded-md bg-white/3 border border-white/6">
<option>Easy</option>
<option>Medium</option>
<option>Hard</option>
</select>
</div>


<div className="md:col-span-2">
<label className="block text-xs text-white/70 mb-1">Topic</label>
<input value={topic} onChange={e=>setTopic(e.target.value)} className="w-full p-3 rounded-md bg-white/3 border border-white/6" />
</div>


<div className="md:col-span-2">
<label className="block text-xs text-white/70 mb-1">Question</label>
<textarea value={question} onChange={e=>setQuestion(e.target.value)} className="w-full p-3 rounded-md bg-white/3 border border-white/6 h-28" />
</div>


{options.map((opt,i)=> (
<div key={i}>
<label className="block text-xs text-white/70 mb-1">Option {String.fromCharCode(65+i)}</label>
<input value={opt} onChange={e=>changeOption(i,e.target.value)} className="w-full p-3 rounded-md bg-white/3 border border-white/6" />
</div>
))}


<div className="md:col-span-2 flex items-center gap-4">
<label className="text-sm">Correct Answer</label>
<select value={answer} onChange={e=>setAnswer(Number(e.target.value))} className="p-2 rounded-md bg-white/3 border border-white/6">
<option value={0}>A</option>
<option value={1}>B</option>
<option value={2}>C</option>
<option value={3}>D</option>
</select>


<div className="ml-auto">
<NeonButton onClick={save}>Save Question</NeonButton>
</div>
</div>
</div>
</div>
)
}