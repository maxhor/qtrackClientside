
import {initGlobal_DB_Data} from '../utils/useGlobal_DB_Data.jsx';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';
import DataForm from './DataForm.jsx';
import {useGlobalState,initGlobalState} from '../utils/useGlobalState.jsx';


export default function DataContainer() {
 

 const [indexVisible,setIndexVisible] = useGlobalState('visibledataform',true);

 const data = initGlobal_DB_Data();
 if (data){
 

return (
<div className="page"> 

   <Header/>
    <DataForm key = "0"  index={indexVisible} />
{/*{data.txnTablesData.map((txnTableData,index)=><DataForm key = {index}  index={indexVisible} />)}*/}

   <Footer/>

</div>
)
}
}