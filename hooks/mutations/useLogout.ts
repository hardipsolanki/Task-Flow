import { authServices } from '@/firebase/auth'
import { queryClient } from '@/lib/queryClient'
import { queryKeys } from '@/lib/queryKeys'
import { useMutation } from '@tanstack/react-query'

export const useLogout = () => {
  return useMutation({
    mutationFn: authServices.logOut,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all() })
    },
    onError: (error) => {
      console.log('Signup failed:', error)
    },
  })
}