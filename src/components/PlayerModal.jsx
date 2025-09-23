import flag from '../assets/flag.svg'
import user from '../assets/user.svg'

export default function PlayerModal({ e, selectedPlayer, team }) {
    return (
        <span className="p-4 rounded-2xl border border-gray-300 space-y-2 text-gray-700">
            <img src={e.image} alt={e.name} className='w-full aspect-square object-cover object-top rounded-2xl' />
            <div className='text-lg font-semibold flex items-center gap-2 ml-1 text-gray-800'>
                <img src={user} alt="player" className='h-5 w-auto rounded-full' />
                <p>{e.name}</p>
            </div>
            <div className='flex gap-1 items-center justify-between text-sm'>
                <span className='flex items-center flex-wrap'>
                    <img src={flag} alt="flag" className="h-6 w-auto" />
                    <p>{e.country}</p>
                </span>
                <span className='px-3 py-1 font-medium bg-gray-200 rounded-lg'>{e.role}</span>
            </div>
            <hr className='bg-gray-500 border-none h-[1.5px]' />
            <p className='font-semibold text-sm'>Rating:</p>
            <div className=' flex items-center justify-between gap-2 text-xs font-semibold'>
                <p>{e.batting_type}</p>
                <p>{e.bowling_type}</p>
            </div>
            <div className=' flex items-center justify-between gap-2 text-xs font-semibold'>
                <p>Price: ${e.bidding_price_usd}</p>
                <button disabled={team.includes(e.playerId)} onClick={() => selectedPlayer(e)} 
                    className="bg-gray-100 disabled:text-gray-400 disabled:bg-gray-200 px-3 py-2 cursor-pointer hover:bg-gray-200 rounded-full transition-colors duration-300 transition-discrete text-xs font-semibold">{team.includes(e.playerId) ? "Selected" : "Choose Player"}</button>
            </div>
        </span>
    )
}