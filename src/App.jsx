import './App.css'
import RoomCanvas from './components/RoomCanvas.jsx'

function App() {
  return (
    <div>
      <h1 className="logo">HomeShift</h1>
      <RoomCanvas width={129} length={169} />
    </div>
  )
}

export default App