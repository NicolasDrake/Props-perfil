import Pessoas from './components/Pessoas'
import './App.css'

function App() {

  return (
    <div className="App">
      <Pessoas
      foto="https://pbs.twimg.com/media/E3gd21FWQAEkxJ1.jpg:large"
      nome="Nicolas"
      idade="17 anos"
      profissao="Desenvolvedor de Sistemas e Administrador"
      localizacao="Itanhaém - Sp"
      altura="1.74"
      peso="65kg"
      tel="11 99999-9999"
      email="Nicolas.1230@outlook.com"
      github="NicolasDrake"
      teams="nicolas.nunes4@etec.sp.gov.br"
      />
    </div>
  )
}

export default App