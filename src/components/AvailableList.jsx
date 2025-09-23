import { use } from "react";
import PlayerModal from "./PlayerModal";

export default function AvailableList({data, selectedPlayer, team}) {
    let dataSet = use(data);
    return (
        <section className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 place-content-center">
            {dataSet.map((e, i) => <PlayerModal key={i} e={e} team={team} selectedPlayer={selectedPlayer} /> )}
        </section>
    )
}