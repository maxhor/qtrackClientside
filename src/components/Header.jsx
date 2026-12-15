import { useGlobalState } from "./utils/useGlobalState";
import {useGlobal_DB_Data} from './utils/useGlobal_DB_Data.jsx'


export default function Header({ children }) {
const _visible = [];
 const data = useGlobal_DB_Data();
 console.log(' render header');
 data.txnTablesData.map((txnTable => visible.push(0)));
 _visible[0] = 1;
 
 let handleClick = (event) => {
 console.Console.log(event);}
 let image = null;
 const [visible,setVisible] = useGlobalState(_visible);
 const [selectedRow,setSelectedRow] = useGlobalState();

  if (selectedRow != undefined) {
   // image = <div className="dropdown" onClick={()=>setSelectedRow(undefined)}><img src="http://localhost:3000/getImg"/></div>
    image = <div className="tooltip" onClick={() => setSelectedRow(undefined)}><img src="http://localhost:3000/getImg"/><span className="tooltiptext">click om tabel weer te zien</span></div>
  }

  return (
    <>
  
      <header className = "header">
       
     <div className="dropdown">
  <button className="dropbtn">Dropdown</button>
  <div className="dropdown-content">
    {data.txnTablesData.map(((txnTable,index) => <a onClick={handleClick} index = {index}>{txnTable.tbName}</a> ))}
    
    </div>
</div>

<div className="dropdown">
  <button className="dropbtn">Dropdqqown</button>
  <div className="dropdown-content">
    <a href="#">Link 1q</a>
    <a href="#">Link 2</a>
    <a href="#">Link 3</a>
  </div>
</div>

 {image}

  
      </header>
    </>
  );
}
