import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './NovoAluno.css'

function NovoTreinador() {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [especialidade, setEspecialidade] = useState('')
    const [telefone, setTelefone] = useState('')
    const navegar = useNavigate()

    function voltar() {
        navegar('/treinadores')
    }

    async function cadastrarTreinador(e) {
        e.preventDefault()

        if (nome === '' || email === '' || especialidade === '') {
            alert('Preencha os campos obrigatórios!')
            return
        }

        const { error } = await supabase
            .from('treinadores')
            .insert({
                nome: nome,
                email: email,
                especialidade: especialidade,
                telefone: telefone
            })

        if (error) {
            alert('Erro ao cadastrar treinador: ' + error.message)
        } else {
            alert('Treinador cadastrado com sucesso!')
            setNome('')
            setEmail('')
            setEspecialidade('')
            setTelefone('')
            navegar('/treinadores')
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario-aluno">
                <h1>Novo Treinador</h1>

                <form onSubmit={cadastrarTreinador}>
                    <div className="campo-formulario">
                        <label>Nome Completo</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            placeholder="Digite o nome do treinador"
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>E-mail</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Digite o e-mail"
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Especialidade</label>
                        <input
                            type="text"
                            value={especialidade}
                            onChange={(e) => setEspecialidade(e.target.value)}
                            placeholder="Ex: Musculação, Funcional, Crossfit"
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Telefone</label>
                        <input
                            type="text"
                            value={telefone}
                            onChange={(e) => setTelefone(e.target.value)}
                            placeholder="Ex: (24) 99999-9999"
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

export default NovoTreinador