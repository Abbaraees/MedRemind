import { ref, onUnmounted } from 'vue';
import { collection, doc, onSnapshot, query } from 'firebase/firestore';
import { db } from '@/firebase/config';

export function useFirestore() {
  
  function useCollection(path, constraints = []) {
    const data = ref([]);
    const loading = ref(true);
    const error = ref(null);

    const q = query(collection(db, path), ...constraints);
    
    const unsubscribe = onSnapshot(q, (snap) => {
      data.value = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      loading.value = false;
    }, (err) => {
      error.value = err;
      loading.value = false;
    });

    onUnmounted(unsubscribe);

    return { data, loading, error };
  }

  return { useCollection };
}
