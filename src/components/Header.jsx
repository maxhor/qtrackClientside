import { useGlobalState,initGlobalState } from "./utils/useGlobalState";
import {useGlobal_DB_Data} from './utils/useGlobal_DB_Data.jsx'
import tblImg from './utils/images/table.png';


export default function Header({ children }) {
const _visible = [];

 const data = useGlobal_DB_Data();
 console.log(' render header');
 data.txnTablesData.map((txnTable => _visible.push(0)));
 _visible[0] = 1;
 
 

 let image = null;
 //*const [visible,setVisible] = useGlobalState(_visible);
 const [selectedRow,setSelectedRow] = useGlobalState('resultset',true);
 const [tbIndex,setTbIndex] = useGlobalState('visibledataform');
 

 let handleClick = (item) => {
 
  setTbIndex(item.currentTarget.dataset.key);
                              console.log('resultset', selectedRow)


 }

console.log(' in header',selectedRow);

  if (selectedRow != -1) {
   // image = <div className="dropdown" onClick={()=>setSelectedRow(undefined)}><img src="http://localhost:3000/getImg"/></div>
    image = <div className="tooltip" onClick={() => setSelectedRow(-1)}><img src={tblImg}/><span className="tooltiptext">click om tabel weer te zien</span></div>
  }

  return (
    <>
  
      <header className = "header">
       
     <div className="dropdown">
  <button className="dropbtn">Dropdown</button>
  <div className="dropdown-content">
    {data.txnTablesData.map(((txnTable,index) => <a onClick={handleClick} data-key={index} key = {index}>{txnTable.tbName}</a> ))}
    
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
