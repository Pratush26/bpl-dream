import { useState, Suspense } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import heroImg from './assets/banner-main.png'
import AvailableList from './components/AvailableList'
import SelectedList from './components/SelectedList'

const players = async () => {
  const res = await (await fetch('/players.json')).json();
  return res;
}
let data = players();
function App() {
  const [team, setTeam] = useState([])
  const [btn1, setBtn1] = useState(true)
  const [coin, setCoin] = useState(10000000)

  let selectedPlayer = (p) => {
    if (coin >= p.bidding_price_usd) {
      setCoin(coin - p.bidding_price_usd);
      setTeam([...team, p.playerId]);
      console.log(team)
    } else alert("You don't have enough coin");
  }

  let deletePlayer = (pid, pp) => {
        setTeam(team.filter(id => id !== pid));
        setCoin(coin + pp);
    }

  return (
    <main>
      <Navbar coin={coin} />
      <section id='hero' className='w-11/12 rounded-2xl py-10 px-6 my-4 mx-auto flex flex-col items-center justify-center text-center text-white gap-4'>
        <img src={heroImg} alt="cricket image" className='w-1/6 h-auto' />
        <h1 className='text-4xl font-bold'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
        <p className='text-sm font-semibold text-gray-400'>Beyond Boundaries Beyond Limits</p>
        <button onClick={() => setCoin(coin + 1000000)} className='bg-[#88b34a] px-4 py-2 hover:bg-[#6e8d42] text-white rounded-full transition-colors duration-300 transition-discrete text-sm font-semibold'>Claim Free Credit</button>
      </section>
      <div className='w-11/12 mx-auto my-6 flex items-center flex-wrap gap-2 justify-between'>
        {btn1 ? <h3 className='text-2xl font-bold'>Available Players</h3> : <h3 className='text-2xl font-bold'>Selected Players</h3>}
        <span>
          <button className={`${btn1 ? 'bg-[#88b34a] text-white font-semibold' : 'hover:bg-[#ddebca]'} cursor-pointer py-3 px-6 rounded-tl-2xl rounded-bl-2xl border border-gray-300 transition-colors duration-300 transition-discrete text-sm`} onClick={() => setBtn1(true)}>Available</button>
          <button className={`${!btn1 ? 'bg-[#88b34a] text-white font-semibold' : 'hover:bg-[#ddebca]'} cursor-pointer py-3 px-6 rounded-tr-2xl rounded-br-2xl border border-gray-300 tansition-colors duration-300 transition-discrete text-sm`} onClick={() => setBtn1(false)}>Selected ({team.length})</button>
        </span>
      </div>
      {btn1 ?
        <Suspense fallback={"Loading...."}>
          <AvailableList data={data} team={team} selectedPlayer={selectedPlayer} />
        </Suspense>
        :
        <SelectedList team={team} data={data} deletePlayer={deletePlayer}/>}
    </main>
  )
}

export default App
