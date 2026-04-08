import type { apiResponse } from "./type";

async function apiRequest<T>(url:string):Promise <apiResponse <T>>  {
      return fetch(url)
    .then ( res =>{
        if(!res.ok){ 
         return {
          data:null,
          error:"error en el sistema",
          status:res.status,
        }
        }
        return res.json().then((body:unknown)=>{
          if(body === null || body === undefined) { 
          return{
             data:null,
             error:"error en la peticion",
             status:res.status,
          };  
          } 
          return {
            data:body as T, 
            error:null,
            status:res.status
          }
        })
    })  
     .catch(() => {
      return {
        data: null,
        error: "fallo la conexion total, compre internet",
        status: 500,
      };
    });
    
}

apiRequest("https://rickandmortyapi.com/api")
  .then(data => console.log(data));