import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './NovoAluno.css'

function EditarTreinador() {
    const { id } = useParams()
    const navegar = useNavigate()
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [especialidade, setEspecialidade] = useState('')
    const [telefone, setTelefone] = useState('')

    useEffect(() => {
        async function buscarTreinador() {
            const { data, error } = await supabase
                .from('treinadores')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                alert('Erro ao consultar treinador: ' + error.message)
            } else {
                setNome(data.nome)
                setEmail(data.email)
                setEspecialidade(data.especialidade)
                setTelefone(data.telefone)
            }
        }

        buscarTreinador()
    }, [id])

    function voltar() {
        navegar('/treinadores')
    }

    async function atualizarTreinador(e) {
        e.preventDefault()

        if (nome === '' || email === '' || especialidade === '') {
            alert('Preencha os campos obrigatórios!')
            return
        }

        const { error } = await supabase
            .from('treinadores')
            .update({
                nome: nome,
                email: email,
                especialidade: especialidade,
                telefone: telefone
            })
            .eq('id', id)

        if (error) {
            alert('Erro ao atualizar treinador: ' + error.message)
        } else {
            alert('Treinador atualizado com sucesso!')
            navegar('/treinadores')
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario-aluno">
                <h1>Editar Treinador</h1>

                <form onSubmit={atualizarTreinador}>
                    <div className="campo-formulario">
                        <label>Nome Completo</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>E-mail</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Especialidade</label>
                        <input
                            type="text"
                            value={especialidade}
                            onChange={(e) => setEspecialidade(e.target.value)}
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Telefone</label>
                        <input
                            type="text"
                            value={telefone}
                            onChange={(e) => setTelefone(e.target.value)}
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

export default EditarTreinador