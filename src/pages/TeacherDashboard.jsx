import React from 'react'
import { Link } from 'react-router-dom'


export default function TeacherDashboard(){
return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="col-span-2 glass p-6 rounded-2xl">
<h2 className="text-xl font-bold mb-3">Welcome, Teacher</h2>
<p className="text-sm text-white/70">From here you can add questions, view the question bank, and generate exam papers.</p>


<div className="mt-6 flex flex-wrap gap-3">
<Link to="/teacher/add-question" className="px-4 py-2 rounded-md bg-white/5">Add Question</Link>
<Link to="/teacher/view-questions" className="px-4 py-2 rounded-md bg-white/5">View Questions</Link>
<Link to="/teacher/generate-exam" className="px-4 py-2 rounded-md bg-white/5">Generate Exam Paper</Link>
</div>
</div>


<div className="glass p-6 rounded-2xl">
<h3 className="font-semibold">Quick Stats</h3>
<div className="mt-4 grid grid-cols-1 gap-3">
<div className="p-3 bg-white/3 rounded-md">Total Questions: <strong>--</strong></div>
<div className="p-3 bg-white/3 rounded-md">Generated Papers: <strong>--</strong></div>
</div>
</div>
</div>
)
}

