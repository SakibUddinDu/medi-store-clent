import { API } from "./api";


export async function getMedicines() {
    try {
        const res = await fetch(`${API}/shop-medicines`, {
            cache: 'no-store',
        });
        if (!res.ok) {
            throw new Error('Failed to fetch medicines');
        }
        console.log(res)
        return res.json();
    } catch (error) {
        console.error('Error fetching medicines:', error);
        return [];
    }
}

 export async function getShopMedicineById(id) {
    try {
        const res = await fetch(`${API}/shop-medicines/${id}`, {
            cache: 'no-store',
        });
        if (!res.ok) {
            throw new Error('Failed to fetch medicine');
        }
        return res.json();
    } catch (error) {
        console.error('Error fetching medicine:', error);
        return null;
    }
}

export async function getCategories() {
    try {
        const res = await fetch(`${API}/categories`, {
            cache: 'no-store',
        });
        if (!res.ok) {
            throw new Error('Failed to fetch categories');
        }   
        return res.json();
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}


