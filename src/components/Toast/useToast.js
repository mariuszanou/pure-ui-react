import { useToastContext } from "./ToastProvider.jsx";

export function useToast() {
  return useToastContext();
}
