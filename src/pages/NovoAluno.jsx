import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './NovoAluno.css'

function NovoAluno() {
    const [nome, setNome] = useState('')
    const [peso, setPeso] = useState('')
    const [altura, setAltura] = useState('')
    const [objetivo, setObjetivo] = useState('')
    const navegar = useNavigate()

    function voltar() {
        navegar('/alunos')
    }

    async function cadastrarAluno(e) {
        e.preventDefault()

        if (nome === '' || peso === '' || altura === '' || objetivo === '') {
            alert('Preencha todos os campos obrigatórios!')
            return
        }

        const { error } = await supabase
            .from('alunos')
            .insert({
                nome: nome,
                peso: peso,
                altura: altura,
                objetivo: objetivo
            })

        if (error) {
            alert('Erro ao cadastrar aluno: ' + error.message)
        } else {
            alert('Aluno cadastrado com sucesso!')
            setNome('')
            setPeso('')
            setAltura('')
            setObjetivo('')
            navegar('/alunos')
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario-aluno">
                <h1>Novo Aluno</h1>

                <form onSubmit={cadastrarAluno}>
                    <div className="campo-formulario">
                        <label>Nome do Aluno</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            placeholder="Digite o nome completo"
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Peso (kg)</label>
                        <input
                            type="text"
                            value={peso}
                            onChange={(e) => setPeso(e.target.value)}
                            placeholder="Ex: 78.5"
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Altura (m)</label>
                        <input
                            type="text"
                            value={altura}
                            onChange={(e) => setAltura(e.target.value)}
                            placeholder="Ex: 1.75"
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Objetivo</label>
                        <input
                            type="text"
                            value={objetivo}
                            onChange={(e) => setObjetivo(e.target.value)}
                            placeholder="Ex: Hipertrofia, Emagrecimento, Condicionamento"
                        />
                    </div>

                    <div className="botoes-formulario">
                        <button type="submit" className="botao-salvar">
                            Cadastrar
                        </button>
                        <button type="button" className="botao-voltar" onClick={voltar}>
                            Voltar
                        </button>
                    </div>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default NovoAluno