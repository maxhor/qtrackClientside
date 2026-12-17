
import {initGlobal_DB_Data,getGlobalMenu} from '../utils/useGlobal_DB_Data.jsx';
import NavBar from './NavBar.jsx';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';
import DataForm from './DataForm.jsx';
import {useGlobalState,initGlobalState} from '../utils/useGlobalState.jsx';


export default function DataContainer() {
 

 const [indexVisible,setIndexVisible] = useGlobalState('visibledataform',true);
 const menu = getGlobalMenu();
 let data = undefined;
 data = initGlobal_DB_Data();
 if (data){
 

return (
<div className="page"> 
   <NavBar/>
 {/*  <Header/>
    <DataForm key = "0"  index={indexVisible} />
commented: {data.txnTablesData.map((txnTableData,index)=><DataForm key = {index}  index={indexVisible} />)}

   <Footer/>
*/}
</div>
)
}
}