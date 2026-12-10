import './App.css'
import RoomCanvas from './components/RoomCanvas.jsx'

function App() {
  return (
    <div>
      <h1 className="logo">HomeShift</h1>
      <RoomCanvas width={12} length={10} />
    </div>
  )
}

export default App