import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './NovoAluno.css'

function EditarAluno() {
    const { id } = useParams()
    const navegar = useNavigate()
    const [nome, setNome] = useState('')
    const [peso, setPeso] = useState('')
    const [altura, setAltura] = useState('')
    const [objetivo, setObjetivo] = useState('')

    useEffect(() => {
        async function buscarAluno() {
            const { data, error } = await supabase
                .from('alunos')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                alert('Erro ao consultar aluno: ' + error.message)
            } else {
                setNome(data.nome)
                setPeso(data.peso)
                setAltura(data.altura)
                setObjetivo(data.objetivo)
            }
        }

        buscarAluno()
    }, [id])

    function voltar() {
        navegar('/alunos')
    }

    async function atualizarAluno(e) {
        e.preventDefault()

        if (nome === '' || peso === '' || altura === '' || objetivo === '') {
            alert('Preencha todos os campos obrigatórios!')
            return
        }

        const { error } = await supabase
            .from('alunos')
            .update({
                nome: nome,
                peso: peso,
                altura: altura,
                objetivo: objetivo
            })
            .eq('id', id)

        if (error) {
            alert('Erro ao atualizar aluno: ' + error.message)
        } else {
            alert('Aluno atualizado com sucesso!')
            navegar('/alunos')
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario-aluno">
                <h1>Editar Aluno</h1>

                <form onSubmit={atualizarAluno}>
                    <div className="campo-formulario">
                        <label>Nome do Aluno</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Peso (kg)</label>
                        <input
                            type="text"
                            value={peso}
                            onChange={(e) => setPeso(e.target.value)}
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Altura (m)</label>
                        <input
                            type="text"
                            value={altura}
                            onChange={(e) => setAltura(e.target.value)}
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Objetivo</label>
                        <input
                            type="text"
                            value={objetivo}
                            onChange={(e) => setObjetivo(e.target.value)}
                        />
                    </div>

                    <div className="botoes-formulario">
                        <button type="submit" className="botao-salvar">
                            Salvar Alterações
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

export default EditarAluno