import { collection, query, getDocs, orderBy, limit, count } from 'firebase/firestore';
import { db } from './config';

export async function getSystemStats() {
  // This would ideally be done via Cloud Functions or a separate stats doc
  // but for a student project, we can do direct counts if collection is small
  const usersSnap = await getDocs(collection(db, 'users'));
  const medsSnap = await getDocs(collection(db, 'medications'));
  
  return {
    totalUsers: usersSnap.size,
    totalMeds: medsSnap.size,
    // Add more stats as needed
  };
}

export async function getAllUsers() {
  const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getRecentActivity(limitCount = 20) {
  const q = query(
    collection(db, 'adherenceLogs'), 
    orderBy('createdAt', 'desc'), 
    limit(limitCount)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
