import { db } from './firebaseService';
import { collection, addDoc, getDocs, query, where, doc, deleteDoc } from 'firebase/firestore';
import type { ProverbResult } from '../types';

const getProverbsCollectionRef = (userId: string) => {
    return collection(db, 'users', userId, 'proverbs');
};

export const saveProverb = async (proverb: ProverbResult, userId: string): Promise<void> => {
    try {
        const proverbsCollection = getProverbsCollectionRef(userId);
        // Check if a proverb with the same custom 'id' already exists to avoid duplicates
        const q = query(proverbsCollection, where("id", "==", proverb.id));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            // No duplicate found, add the new proverb
            // Make sure not to save firestoreId in the document itself
            const { firestoreId, ...proverbData } = proverb;
            await addDoc(proverbsCollection, proverbData);
        }
    } catch (error) {
        console.error("Error saving proverb to Firestore:", error);
    }
};

export const getProverbs = async (userId: string): Promise<ProverbResult[]> => {
    try {
        const proverbsCollection = getProverbsCollectionRef(userId);
        const querySnapshot = await getDocs(proverbsCollection);
        return querySnapshot.docs.map(doc => ({
            ...(doc.data() as ProverbResult),
            firestoreId: doc.id
        }));
    } catch (error) {
        console.error("Error getting proverbs from Firestore:", error);
        return [];
    }
};

// This function finds and deletes a proverb using its custom ID, not the Firestore document ID.
export const deleteProverb = async (proverbId: string, userId: string): Promise<void> => {
    try {
        const proverbsCollection = getProverbsCollectionRef(userId);
        const q = query(proverbsCollection, where("id", "==", proverbId));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const deletePromises = querySnapshot.docs.map(docSnapshot => deleteDoc(doc(db, 'users', userId, 'proverbs', docSnapshot.id)));
            await Promise.all(deletePromises);
        }
    } catch (error) {
        console.error("Error deleting proverb from Firestore:", error);
    }
};
