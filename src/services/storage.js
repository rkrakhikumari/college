const KEYS = {
QUESTIONS: 'ce_questions_v2',
PAPERS: 'ce_papers_v2',
}


const uid = () => Math.random().toString(36).slice(2,9)


export function loadQuestions(){
const raw = localStorage.getItem(KEYS.QUESTIONS)
if(!raw){
const sample = [
{ id: uid(), subject: 'Mathematics', topic: 'Calculus', difficulty: 'Easy', question: 'Derivative of x^2?', options: ['2x','x','x^2','1'], answer: 0 },
{ id: uid(), subject: 'Physics', topic: 'Mechanics', difficulty: 'Medium', question: "Newton's second law relates force to what?", options: ['Velocity','Acceleration','Mass','Energy'], answer: 1 },
]
localStorage.setItem(KEYS.QUESTIONS, JSON.stringify(sample))
return sample
}
try{ return JSON.parse(raw) }catch{ return [] }
}


export function saveQuestions(list){ localStorage.setItem(KEYS.QUESTIONS, JSON.stringify(list)) }


export function loadPapers(){ const raw = localStorage.getItem(KEYS.PAPERS); return raw? JSON.parse(raw): [] }
export function savePapers(list){ localStorage.setItem(KEYS.PAPERS, JSON.stringify(list)) }


export function addQuestion(q){ const list = loadQuestions(); list.unshift(q); saveQuestions(list); return q }
export function deleteQuestion(id){ const list = loadQuestions().filter(x=> x.id!==id); saveQuestions(list); return list }


export function createPaper({ title, subject, questions }){
const papers = loadPapers()
const paper = { id: uid(), title, subject, questions, createdAt: new Date().toISOString() }
papers.unshift(paper)
savePapers(papers)
return paper
}