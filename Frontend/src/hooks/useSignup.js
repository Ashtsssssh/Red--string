
import { useMutation } from '@tanstack/react-query'
import { signup } from '../lib/api'
import { useQueryClient } from '@tanstack/react-query';


function useSignup() {

     const queryClient = useQueryClient();
    
      const {mutate,isPending,error} = useMutation({
        mutationFn: signup,
        onSuccess:()=>{ queryClient.invalidateQueries({queryKey:["authUser"]})
    
        }
      })
  return ({ error , isPending , mutate:signinMutation} );
}

export default useSignup