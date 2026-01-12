import React from 'react';
import { db } from '../firebase/firebase';

export default function FirebaseStatus() {
  const initialized = !!db;

  return (
    <div className={`px-3 py-1 rounded-md text-xs font-bold ${initialized ? 'bg-green-600/10 text-green-300 border border-green-400/20' : 'bg-red-600/10 text-red-300 border border-red-400/20'}`}>
      {initialized ? 'Firebase: OK' : 'Firebase: Not Initialized'}
    </div>
  );
}
