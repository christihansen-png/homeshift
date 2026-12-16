import './App.css'
import RoomCanvas from './components/RoomCanvas.jsx'
import Logo from './components/Logo.jsx'

function App() {
  return (
    <div>
      <h1 className="logo"><Logo height={80}  /></h1>
      <RoomCanvas width={129} length={169} />
    </div>
  )
}

export default App