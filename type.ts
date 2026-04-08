export interface apiResponse <T>{
    data: T | null;
    error: string | null;
    status:number
} //creacion del molde para guardar la respuesta de la api
