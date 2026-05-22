import { authServices } from "@/firebase/auth";
import { queryKeys } from "@/lib/queryKeys";
import { useQuery } from "@tanstack/react-query";

export const useGetAuth = () => {
    return useQuery({
        queryFn: () => authServices.getAuth(),
        queryKey: queryKeys.users.all(),
    });
};
