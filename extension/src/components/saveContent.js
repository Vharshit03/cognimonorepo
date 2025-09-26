import axiosClient from "../utils/axiosClient"

export default async function SaveData(data){

    try{

        const response = await axiosClient.post('/user/save',data)
        
    }
    catch(err)
    {

    }
}