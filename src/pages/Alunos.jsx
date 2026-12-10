import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './Alunos.css'

function Alunos() {
    const [alunos, setAlunos] = useState([])
    const [carregando, setCarregando] = useState(true)
    const navegar = useNavigate()

    useEffect(() => {
        async function buscarAlunos() {
            const { data, error } = await supabase
                .from('alunos')
                .select('*')
                .order('nome')

            if (error) {
                alert('Erro ao consultar alunos: ' + error.message)
            } else {
                setAlunos(data)
            }

            setCarregando(false)
        }

        buscarAlunos()
    }, [])

    function novoAlunoPage() {
        navegar('/novoaluno')
    }

    function editarAlunoPage(id) {
        navegar(`/editaraluno/${id}`)
    }

    function detalhesAlunoPage(id) {
        navegar(`/detalhesaluno/${id}`)
    }

    async function excluirAluno(id) {
        const confirmar = window.confirm('Deseja mesmo excluir o aluno?')

        if (!confirmar) {
            return
        }

        const { error } = await supabase
            .from('alunos')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir aluno: ' + error.message)
        } else {
            alert('Aluno excluído com sucesso!')
            setAlunos(alunos.filter((aluno) => aluno.id !== id))
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-alunos">
                <div className="cabecalho-alunos">
                    <h1>Alunos Cadastrados</h1>
                    <button className="botao-novo-aluno" onClick={novoAlunoPage}>
                        Novo Aluno
                    </button>
                </div>

                <table className="tabela-alunos">
                    <thead>
                        <tr>
                            <th>Aluno</th>
                            <th>Peso (kg)</th>
                            <th>Altura (m)</th>
                            <th>Objetivo</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {carregando ? (
                            <tr>
                                <td colSpan="5">Carregando alunos...</td>
                            </tr>
                        ) : alunos.length === 0 ? (
                            <tr>
                                <td colSpan="5">Nenhum aluno cadastrado.</td>
                            </tr>
                        ) : (
                            alunos.map((aluno) => (
                                <tr key={aluno.id}>
                                    <td>{aluno.nome}</td>
                                    <td>{aluno.peso} kg</td>
                                    <td>{aluno.altura} m</td>
                                    <td>{aluno.objetivo}</td>
                                    <td>
                                        <button
                                            className="botao-acao botao-detalhes"
                                            onClick={() => detalhesAlunoPage(aluno.id)}
                                        >
                                            Detalhes
                                        </button>
                                        <button
                                            className="botao-acao"
                                            onClick={() => editarAlunoPage(aluno.id)}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            className="botao-acao botao-excluir"
                                            onClick={() => excluirAluno(aluno.id)}
                                        >
                                            Excluir
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </PaginaLayout>
    )
}

export default Alunos