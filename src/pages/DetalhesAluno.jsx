import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './DetalhesAluno.css'

function DetalhesAluno() {
    const { id } = useParams()
    const navegar = useNavigate()
    const [aluno, setAluno] = useState(null)

    useEffect(() => {
        async function buscarDetalhes() {
            const { data, error } = await supabase
                .from('alunos')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                alert('Erro ao carregar detalhes do aluno: ' + error.message)
            } else {
                setAluno(data)
            }
        }

        buscarDetalhes()
    }, [id])

    function voltar() {
        navegar('/alunos')
    }

    function irParaEditar() {
        navegar(`/editaraluno/${id}`)
    }

    return (
        <PaginaLayout>
            <div className="pagina-detalhes-aluno">
                <h1>Ficha do Aluno</h1>

                {!aluno ? (
                    <p>Carregando informações...</p>
                ) : (
                    <div className="cartao-detalhes">
                        <p><strong>Nome:</strong> {aluno.nome}</p>
                        <p><strong>Peso:</strong> {aluno.peso} kg</p>
                        <p><strong>Altura:</strong> {aluno.altura} m</p>
                        <p><strong>Objetivo:</strong> {aluno.objetivo}</p>

                        <div className="botoes-detalhes">
                            <button className="botao-editar-ficha" onClick={irParaEditar}>
                                Editar Ficha
                            </button>
                            <button className="botao-voltar-ficha" onClick={voltar}>
                                Voltar
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </PaginaLayout>
    )
}

export default DetalhesAluno