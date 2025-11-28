import React, {useState} from 'react'
import axios from 'axios'
export default function BookForm({onSaved,backend}){
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  async function submit(e){ e.preventDefault(); await axios.post(`${backend}/api/books`, { title, author }); setTitle(''); setAuthor(''); onSaved(); }
  return (<form onSubmit={submit} style={{marginBottom:20}}>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input placeholder="Author" value={author} onChange={e=>setAuthor(e.target.value)} />
      <button type="submit">Add</button></form>)
}
