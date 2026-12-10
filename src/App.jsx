import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from './supabase'
import RotaProtegida from './components/RotaProtegida'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Alunos from './pages/Alunos'
import NovoAluno from './pages/NovoAluno'
import EditarAluno from './pages/EditarAluno'
import DetalhesAluno from './pages/DetalhesAluno'
import Treinadores from './pages/Treinadores'
import NovoTreinador from './pages/NovoTreinador'
import EditarTreinador from './pages/EditarTreinador'
import './App.css'

function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function verificarSessao() {
      const { data } = await supabase.auth.getSession()
      setSessao(data.session)
      setCarregando(false)
    }

    verificarSessao()

    const { data } = supabase.auth.onAuthStateChange((evento, sessaoAtual) => {
      setSessao(sessaoAtual)
    })

    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  if (carregando) {
    return <p>Carregando sistema...</p>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RotaProtegida sessao={sessao}>
              <Dashboard />
            </RotaProtegida>
          }
        />

        <Route
          path="/alunos"
          element={
            <RotaProtegida sessao={sessao}>
              <Alunos />
            </RotaProtegida>
          }
        />

        <Route
          path="/novoaluno"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoAluno />
            </RotaProtegida>
          }
        />

        <Route
          path="/editaraluno/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarAluno />
            </RotaProtegida>
          }
        />

        <Route
          path="/detalhesaluno/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <DetalhesAluno />
            </RotaProtegida>
          }
        />

        <Route
          path="/treinadores"
          element={
            <RotaProtegida sessao={sessao}>
              <Treinadores />
            </RotaProtegida>
          }
        />

        <Route
          path="/novotreinador"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoTreinador />
            </RotaProtegida>
          }
        />

        <Route
          path="/editartreinador/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarTreinador />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App