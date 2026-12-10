import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import './Dashboard.css'

function Dashboard() {
    const [totalAlunos, setTotalAlunos] = useState(0)
    const [totalTreinadores, setTotalTreinadores] = useState(0)

    useEffect(() => {
        async function carregarTotais() {
            const respostaAlunos = await supabase.from('alunos').select('*')
            if (!respostaAlunos.error) {
                setTotalAlunos(respostaAlunos.data.length)
            }

            const respostaTreinadores = await supabase.from('treinadores').select('*')
            if (!respostaTreinadores.error) {
                setTotalTreinadores(respostaTreinadores.data.length)
            }
        }

        carregarTotais()
    }, [])

    return (
        <PaginaLayout>
            <div className="pagina-dashboard">
                <h1>Painel da Academia</h1>
                <p>Bem-vindo ao sistema de controle de alunos e treinadores.</p>

                <div className="indicadores">
                    <CartaoIndicador titulo="Alunos Matriculados" valor={totalAlunos} />
                    <CartaoIndicador titulo="Treinadores Ativos" valor={totalTreinadores} />
                    <CartaoIndicador titulo="Modalidade Principal" valor="Musculação" />
                </div>
            </div>
        </PaginaLayout>
    )
}

export default Dashboard