import { useFirestore } from './useFirestore';

export default function useSensorData() {
  const { data, loading } = useFirestore();
  return { sensors: data, loading };
}
