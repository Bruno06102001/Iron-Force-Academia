import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import './MenuLateral.css'

function MenuLateral() {
    const navegar = useNavigate()

    function irParaDashboard() {
        navegar('/dashboard')
    }

    function irParaAlunos() {
        navegar('/alunos')
    }

    function irParaTreinadores() {
        navegar('/treinadores')
    }

    async function sair() {
        const { error } = await supabase.auth.signOut()

        if (error) {
            alert('Erro ao sair do sistema!')
            return
        }

        navegar('/login')
    }

    return (
        <aside className="menu-lateral">
            <h2>Menu</h2>
            <ul>
                <li>
                    <button type="button" className="link-menu" onClick={irParaDashboard}>
                        Dashboard
                    </button>
                </li>
                <li>
                    <button type="button" className="link-menu" onClick={irParaAlunos}>
                        Alunos
                    </button>
                </li>
                <li>
                    <button type="button" className="link-menu" onClick={irParaTreinadores}>
                        Treinadores
                    </button>
                </li>
            </ul>

            <button type="button" className="botao-sair" onClick={sair}>
                Sair
            </button>
        </aside>
    )
}

export default MenuLateral