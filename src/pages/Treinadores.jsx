import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './Treinadores.css'

function Treinadores() {
    const [treinadores, setTreinadores] = useState([])
    const [carregando, setCarregando] = useState(true)
    const navegar = useNavigate()

    useEffect(() => {
        async function buscarTreinadores() {
            const { data, error } = await supabase
                .from('treinadores')
                .select('*')
                .order('nome')

            if (error) {
                alert('Erro ao consultar treinadores: ' + error.message)
            } else {
                setTreinadores(data)
            }

            setCarregando(false)
        }

        buscarTreinadores()
    }, [])

    function novoTreinadorPage() {
        navegar('/novotreinador')
    }

    function editarTreinadorPage(id) {
        navegar(`/editartreinador/${id}`)
    }

    async function excluirTreinador(id) {
        const confirmar = window.confirm('Deseja mesmo excluir o treinador?')

        if (!confirmar) {
            return
        }

        const { error } = await supabase
            .from('treinadores')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir treinador: ' + error.message)
        } else {
            alert('Treinador excluído com sucesso!')
            setTreinadores(treinadores.filter((treinador) => treinador.id !== id))
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-treinadores">
                <div className="cabecalho-treinadores">
                    <h1>Treinadores Cadastrados</h1>
                    <button className="botao-novo-treinador" onClick={novoTreinadorPage}>
                        Novo Treinador
                    </button>
                </div>

                <table className="tabela-treinadores">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>E-mail</th>
                            <th>Especialidade</th>
                            <th>Telefone</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {carregando ? (
                            <tr>
                                <td colSpan="5">Carregando treinadores...</td>
                            </tr>
                        ) : treinadores.length === 0 ? (
                            <tr>
                                <td colSpan="5">Nenhum treinador cadastrado.</td>
                            </tr>
                        ) : (
                            treinadores.map((treinador) => (
                                <tr key={treinador.id}>
                                    <td>{treinador.nome}</td>
                                    <td>{treinador.email}</td>
                                    <td>{treinador.especialidade}</td>
                                    <td>{treinador.telefone}</td>
                                    <td>
                                        <button
                                            className="botao-acao"
                                            onClick={() => editarTreinadorPage(treinador.id)}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            className="botao-acao botao-excluir"
                                            onClick={() => excluirTreinador(treinador.id)}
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

export default Treinadores