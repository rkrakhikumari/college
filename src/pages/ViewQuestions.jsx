import React, { useEffect, useState } from 'react'
import { loadQuestions, deleteQuestion } from '../services/storage'


export default function ViewQuestions(){
const [questions, setQuestions] = useState([])


useEffect(()=> setQuestions(loadQuestions()), [])


function remove(id){
if(!confirm('Delete this question?')) return
deleteQuestion(id)
setQuestions(loadQuestions())
}


return (
<div className="max-w-5xl mx-auto grid gap-4">
<h2 className="text-xl font-bold">Question Bank</h2>
<div className="grid md:grid-cols-2 gap-4">
{questions.map(q=> (
<div key={q.id} className="glass p-4 rounded-xl">
<div className="flex justify-between items-start">
<div>
<div className="text-sm text-white/60">{q.subject} • {q.topic} • {q.difficulty}</div>
<div className="mt-2 font-semibold">{q.question}</div>
<div className="mt-3 grid grid-cols-1 gap-2">
{q.options.map((o,idx)=> (
<div key={idx} className={`p-2 rounded-md ${idx===q.answer? 'bg-green-700/20 border border-green-500/20':'bg-white/3'}`}>{String.fromCharCode(65+idx)}. {o}</div>
))}
</div>
</div>


<div className="flex flex-col gap-2">
<button onClick={()=>remove(q.id)} className="text-xs px-3 py-1 rounded-md bg-red-600/60">Delete</button>
</div>
</div>
</div>
))}
</div>
</div>
)
}