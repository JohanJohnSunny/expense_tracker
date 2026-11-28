import { useState, useEffect, useCallback } from 'react';
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

export function useTransactions(uid) {
  const [transactions, setTransactions] = useState([]);
  const [startingBalances, setStartingBalances] = useState({ Cash: 0, Bank: 0, 'Credit Card': 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!uid) {
      setTransactions([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const q = query(
      collection(db, 'transactions'),
      where('uid', '==', uid)
    );

    const unsubscribeTransactions = onSnapshot(
      q,
      (snapshot) => {
        let txns = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          date: doc.data().date?.toDate?.() ? doc.data().date.toDate().toISOString().split('T')[0] : doc.data().date,
        }));
        
        // Sort locally to avoid needing a Firestore composite index
        txns.sort((a, b) => {
          if (a.date !== b.date) {
            return new Date(b.date) - new Date(a.date);
          }
          // fallback to createdAt if dates are the same
          return (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0);
        });

        setTransactions(txns);
        setLoading(false);
      },
      (err) => {
        console.error('Firestore snapshot error:', err);
        setError(err.message);
        setLoading(false);
      }
    );

    const unsubscribeUser = onSnapshot(
      doc(db, 'users', uid),
      (docSnap) => {
        if (docSnap.exists()) {
          setStartingBalances(docSnap.data().balances || { Cash: 0, Bank: 0, 'Credit Card': 0 });
        }
      },
      (err) => {
        console.error('Firestore user snapshot error:', err);
      }
    );

    return () => {
      unsubscribeTransactions();
      unsubscribeUser();
    };
  }, [uid]);

  const addTransaction = useCallback(
    async (data) => {
      if (!uid) throw new Error('User not authenticated');
      await addDoc(collection(db, 'transactions'), {
        ...data,
        uid,
        amount: parseFloat(data.amount),
        date: Timestamp.fromDate(new Date(data.date)),
        createdAt: Timestamp.now(),
      });
    },
    [uid]
  );

  const updateTransaction = useCallback(
    async (id, data) => {
      if (!uid) throw new Error('User not authenticated');
      const docRef = doc(db, 'transactions', id);
      await updateDoc(docRef, {
        ...data,
        amount: parseFloat(data.amount),
        date: Timestamp.fromDate(new Date(data.date)),
        updatedAt: Timestamp.now(),
      });
    },
    [uid]
  );

  const deleteTransaction = useCallback(
    async (id) => {
      if (!uid) throw new Error('User not authenticated');
      const docRef = doc(db, 'transactions', id);
      await deleteDoc(docRef);
    },
    [uid]
  );

  const updateStartingBalances = useCallback(
    async (balances) => {
      if (!uid) throw new Error('User not authenticated');
      await setDoc(doc(db, 'users', uid), { balances }, { merge: true });
    },
    [uid]
  );

  // Computed values
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + (t.amount || 0), 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + (t.amount || 0), 0);

  // Add the starting balances to the total balance
  const totalStartingBalance = Object.values(startingBalances).reduce((a, b) => a + (b || 0), 0);
  const balance = totalStartingBalance + totalIncome - totalExpenses;

  const expensesByCategory = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + (t.amount || 0);
      return acc;
    }, {});

  const expensesByMonth = transactions
    .filter((t) => t.type === 'expense' && t.date)
    .reduce((acc, t) => {
      const month = t.date.substring(0, 7); // "YYYY-MM"
      acc[month] = (acc[month] || 0) + (t.amount || 0);
      return acc;
    }, {});

  const balancesByAccount = transactions.reduce((acc, t) => {
    const account = t.accountType || 'Cash';
    if (!acc[account]) acc[account] = 0;
    if (t.type === 'income') {
      acc[account] += (t.amount || 0);
    } else {
      acc[account] -= (t.amount || 0);
    }
    return acc;
  }, { ...startingBalances });

  return {
    transactions,
    loading,
    error,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    updateStartingBalances,
    startingBalances,
    totalIncome,
    totalExpenses,
    balance,
    expensesByCategory,
    expensesByMonth,
    balancesByAccount,
  };
}
