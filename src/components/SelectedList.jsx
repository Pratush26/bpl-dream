import { use } from "react";
import deleteIcon from "../assets/delete.svg"

export default function SelectedList({ data, team, deletePlayer }) {
    let dataSet = use(data);
    let players = dataSet.filter(p => team.includes(p.playerId));
    if (team.length === 0) {
    return (
      <h3 className="text-center text-gray-500 font-semibold my-10">
        No Player Selected
      </h3>
    );
  }
    return (
        <section className="w-11/12 space-y-2 mx-auto my-6">
            {players.map((e, i) => (
                <div key={i} className="grid sm:grid-cols-4 grid-cols-3 items-center justify-items-center-safe gap-2 font-semibold text-gray-800 bg-gray-100 py-4 px-8 rounded-2xl">
                    <p>{e.name}</p>
                    <p className="text-xs">{e.role}</p>
                    <p className="text-xs hidden sm:block">$ {e.bidding_price_usd}</p>
                    <button onClick={() => deletePlayer(e.playerId, e.bidding_price_usd)} className="cursor-pointer"><img src={deleteIcon} alt="delete" className="h-6 w-auto" /></button>
                </div>
            ))}
        </section>
    )
}