import { useState } from "react";
 import "./Lottery.css";
import { genTicket, Sum} from "./helper";
import Ticket from "./Ticket";

 
export default function Lottery({n, winningSum}){
    let [ticket, setTicket] = useState(genTicket(n));
    let isWinning = Sum(ticket) === winningSum;
     let message = isWinning ? "congrats ,you won !" : "sorry, you lost !";

    let buyTicket = () => {
        setTicket(genTicket(n));
    }
    
    return(
        <div>
            <h1>Lottery Game!!</h1>
             <Ticket ticket={ticket}/>
            <br></br><br></br>
            <button onClick={buyTicket}>Buy New Ticket</button>
            <h5>{message}</h5>
        </div>
    );
}