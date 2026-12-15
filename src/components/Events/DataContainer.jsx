
import {initGlobal_DB_Data} from '../utils/useGlobal_DB_Data.jsx';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';
import DataForm from './DataForm.jsx';



export default function DataContainer() {
 const data = initGlobal_DB_Data();
 if (data){
 //{data.txnTables.map((txnTablesData)=><DataForm data={txnTable}) />}

return (
<div className="page"> 

   <Header/>

{data.txnTablesData.map((txnTableData,index)=><DataForm index={index} />)}
   <Footer/>

</div>
)
}
}