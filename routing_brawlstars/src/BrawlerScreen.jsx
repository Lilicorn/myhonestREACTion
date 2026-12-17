import { useParams } from "react-router";

export default function BrawlerScreen(){


  let {brawlerid} = useParams();
  // params.teamId


    return
    <bs-div>
<h1>szia brawler: {brawlerid}</h1>    </bs-div>
}