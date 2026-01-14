import {useState} from 'react'
import Header from '../../components/Header/Header'
import "./index.scss"
import SubmenuLivros from '../../components/SubmenuLivros/SubmenuLivros'
import { LivrosService } from '../../api/LivrosService'

const LivrosCadastro = () => {
  const initialFormState = {
    id: "",
    titulo: "",
    num_paginas: "",
    isbn: "",
    editora: "",
  }

  const [livro, setLivro] = useState(initialFormState)

  async function createLivro(event){
    event?.preventDefault()

    const body = {
      id: Number(livro.id),
      titulo: livro.titulo,
      num_paginas: Number(livro.num_paginas),
      isbn: livro.isbn,
      editora: livro.editora
    }

    if (
      body.id &&
      body.titulo &&
      body.num_paginas &&
      body.isbn &&
      body.editora
    ) {
      await LivrosService.createLivro(body)
      .then((response)=>{
        alert(response.data.mensagem ?? "Livro cadastrado com sucesso")
        setLivro(initialFormState)
      })
      .catch(({response:{data,status}})=>{
        alert(`${status} - ${data.mensagem ?? data}`)      
      });
    } else {
      alert("Preencha todos os campos antes de cadastrar.")
    }
  }

  return (
  <>
    <Header/>    
    <SubmenuLivros/>
    <div className='livrosCadastro'>
        <h1>Cadastro de Livros</h1>
        <div>          
          <form
            id="formulario"
            onSubmit={(event) => {
              createLivro(event)
            }}
          >
          <div className='form-group'>
            <label>Id</label>
            <input
              type="number"
              id='id'
              required
              value={livro.id}
              onChange={(event)=>{ setLivro({...livro, id: event.target.value})}}
            ></input>
          </div>
          <div className='form-group'>
            <label>Titulo</label>
            <input
              type="text"
              id='titulo'
              required
              value={livro.titulo}
              onChange={(event)=>{ setLivro({...livro, titulo: event.target.value})}}
            ></input>
          </div>
          <div className='form-group'>
            <label>Número de Páginas</label>
            <input
              type="number"
              id='num'
              required
              value={livro.num_paginas}
              onChange={(event)=>{ setLivro({...livro, num_paginas: event.target.value})}}
            ></input>
          </div>
          <div className='form-group'>
            <label>ISBN</label>
            <input
              type="text"
              id='isbn'
              required
              value={livro.isbn}
              onChange={(event)=>{ setLivro({...livro, isbn: event.target.value})}}
            ></input>
          </div>
          <div className='form-group'>
            <label>Editora</label>
            <input
              type="text"
              id='editora'
              required
              value={livro.editora}
              onChange={(event)=>{ setLivro({...livro, editora: event.target.value})}}
            ></input>
          </div> 
          <div className='form-group'>
            <button type='submit'>Cadastrar Livro</button>  
          </div>         
          </form>
        </div>
    </div>
  </>
  )
  
}

export default LivrosCadastro
