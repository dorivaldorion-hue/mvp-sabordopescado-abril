import { collection, setDoc, doc } from 'firebase/firestore';
import { db } from './firebase';
import { MENU_DATA } from './data';

export async function seedDatabase() {
    try {
        const productsCol = collection(db, 'products');
        let count = 0;
        
        for (const cat of MENU_DATA) {
            for (const item of cat.items) {
                if (item.isDivider) continue;
                
                const productId = doc(productsCol).id;
                await setDoc(doc(productsCol, productId), {
                    ...item,
                    category: cat.title,
                });
                count++;
            }
        }
        alert(`Bando de dados populado com ${count} produtos!`);
    } catch(e) {
        console.error(e);
        alert("Erro ao popular BD");
    }
}
