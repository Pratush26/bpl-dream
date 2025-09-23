import logo from '../assets/logo.png'
import coinImg from '../assets/coin.svg'

export default function Navbar({coin}) {
  return (
    <nav className='flex items-center justify-between w-11/12 mx-auto text-sm p-3'>
        <a href="/">
            <img src={logo} className="logo h-12 w-auto" alt="cricket logo" />
        </a>
        <div className='hidden sm:flex items-center justify-center gap-4'>
            <a href="/">Home</a>
            <a href="/">Fixtures</a>
            <a href="/">Teams</a>
            <a href="/">Schedules</a>
            <span className='flex items-center justify-center gap-1 py-2 px-4 rounded-full border border-gray-300'><img src={coinImg} alt="coin" className='h-6 w-6' /> {coin}</span>
        </div>
    </nav>
  )
}