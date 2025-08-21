
import { axiosInstance } from "./axios";

  
  //API CALLS BACKEND USING AXIOS TO SIGNUP USERS

export const signup = async(signupData) => {
  
      const response = await axiosInstance.post("/auth/signup",signupData);

      return response.data;
}

export const getAuthUser = async () => {
      

      const res= await axiosInstance.get("/me");
      //  console.log(res.data.user)

      return res.data ?? null ;
    
}


export const completeOnboarding = async(userData) =>{

  const response = await axiosInstance.post("/auth/onboarding",userData);

  return response.data ;
}



export const login = async(loginData) =>{

  const response = await axiosInstance.post("/auth/login",loginData);

  return response.data ;
}

 