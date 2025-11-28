import React, { useEffect, useState } from 'react'
import axios from 'axios'
import BookList from './components/BookList'
import BookForm from './components/BookForm'
const BACKEND = import.meta.env.VITE_API_BASE || 'http://localhost:4000'
export default function App(){
  const [books, setBooks] = useState([])
  useEffect(()=>{ fetchBooks() }, [])
  async function fetchBooks(){ try{ const res = await axios.get(`${BACKEND}/api/books`); setBooks(res.data) }catch(e){ console.error(e) } }
  return (<div style={{padding:20}}>
      <h1>Simple Archive App</h1>
      <p>Backend (Render) service name: <strong>eca-backend</strong></p>
      <BookForm onSaved={fetchBooks} backend={BACKEND} />
      <BookList books={books} onChange={fetchBooks} backend={BACKEND} />
    </div>)
}
