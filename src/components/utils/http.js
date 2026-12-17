

export async function getMenu(){
 const response = await fetch('http://localhost:3000/init',{
      method:'POST',  
      headers:{'content-type' : 'application/json'}
    });
 
    if (!response.ok){
        const error = new Error('data niet gevonden');
        console.log(' dataError');
        throw error;
    }
  const dataFetched = await response.json();
  let a = 0;
  //console.log(dataFetched);
  return dataFetched;
}
export async function getData(){
 const response = await fetch('http://localhost:3000/getTxn',{
      method:'POST',
      
      body: JSON.stringify({
         "txType" : "verkorder",
         "colNames": [
               "Relatienr",
                "Vertnr"
               
            ],
            "values": [10669,
            1]
    }),     
      headers:{'content-type' : 'application/json'}
    });
 
    if (!response.ok){
        const error = new Error('data niet gevonden');
        console.log(' dataError');
        throw error;
    }
  const dataFetched = await response.json();
  let a = 0;
  //console.log(dataFetched);
  return dataFetched;
}

/*   console.log('datafetching');
    const response = await fetch('http://localhost:3000/getTxnEmpty',{
      method:'POST',
      
      body: JSON.stringify({
            "txType": "FActuuR",
            "buildfrom": "ORDER",
            "number": 25049,
            "bVerkoop": true }),
        
       
      headers:{'content-type' : 'application/json'}
    });
 */