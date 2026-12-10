import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import './Login.css'

function Login() {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const navegar = useNavigate()

    useEffect(() => {
        async function testarConexao() {
            const { data, error } = await supabase.auth.getSession()

            if (error) {
                console.log('Erro ao consultar o Supabase:', error.message)
            } else {
                console.log('Cliente Supabase inicializado!', data.session)
            }
        }

        testarConexao()
    }, [])

    async function entrar(evento) {
        evento.preventDefault()

        if (email === '' || senha === '') {
            alert('Preencha o e-mail e a senha!')
            return
        }

        const { error } = await supabase.auth.signInWithPassword({
            email: email,
            password: senha
        })

        if (error) {
            alert('E-mail ou senha incorretos!')
            return
        }

        navegar('/dashboard')
    }

    return (
        <div className="pagina-login">
            <form className="formulario-login" onSubmit={entrar}>
                <h1>Iron Force Academia</h1>
                <h2>Acesso ao Sistema</h2>

                <div className="campo-login">
                    <label>E-mail</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Digite seu e-mail"
                    />
                </div>

                <div className="campo-login">
                    <label>Senha</label>
                    <input
                        type="password"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        placeholder="Digite sua senha"
                    />
                </div>

                <button type="submit" className="botao-entrar">
                    Entrar
                </button>
            </form>
        </div>
    )
}

export default Login