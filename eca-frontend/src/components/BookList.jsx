import React from 'react'
import axios from 'axios'
export default function BookList({books,onChange,backend}){
  async function remove(id){ await axios.delete(`${backend}/api/books/${id}`); onChange(); }
  return (<div><h2>Books</h2><ul>
      {books.map(b => (<li key={b.id}>{b.title} — {b.author} <button onClick={()=>remove(b.id)}>Delete</button></li>))}
    </ul></div>)
}
