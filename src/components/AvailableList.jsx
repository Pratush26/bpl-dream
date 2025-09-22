import { use } from "react";
import PlayerModal from "./PlayerModal";

export default function AvailableList({data}) {
    let dataSet = use(data);
    console.log(dataSet);
    return (
        <section className="w-11/12 mx-auto grid grid-cols-4 gap-4 place-content-center">
            {dataSet.map((e, i) => <PlayerModal i={i} e={e} /> )}
        </section>
    )
}