//obtains all task
export interface apiResponse <T> {
    data : T | null;
    error: string | null;
    status: number;
}  

async function GetTask<T>(url:string): Promise<apiResponse<T>> { 
     const res = await fetch(url)
    try {
        const res = await fetch(url)
        if (!res.ok) {
            let response  = {
                data: null,
                error: `algo salio mal ${res.statusText}`,
                status: res.status
            } 
            return response
        } 
       
    } 
    catch (error) {
        let errorResponse  = {
                data: null,
                error: `se perdio la conexion ${res.statusText}`,
                status: res.status
            }  
            return errorResponse
    }  
    return
}