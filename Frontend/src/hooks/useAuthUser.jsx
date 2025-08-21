
import { useQuery } from "@tanstack/react-query";
import {getAuthUser} from "../lib/api.js"

const useAuthUser = ()=>{
    

    const authUser= useQuery({
        queryKey:["authUser"] ,  // when we invalidate this using key it runs this query again
        queryFn: getAuthUser,
        retry:false
    });
    
    return { isLoading: authUser.isLoading, authUser:authUser.data?.user }
};



export default useAuthUser ;