import { authServices } from '@/firebase/auth'
import { useMutation } from '@tanstack/react-query'

export const useLogin = () => {
  return useMutation({
    mutationFn: authServices.login,
    onSuccess: () => {
    },
    onError: (error) => {
      console.log('Signup failed:', error)
    },
  })
}