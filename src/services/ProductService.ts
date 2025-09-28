import { DraftProductSchema, ProductSchema, ProductsSchema, type Product } from "../types";
import { safeParse } from "valibot";
import axios from "axios";
import { toBoolean } from "../helpers";

type ProductData = {
    [k: string]: FormDataEntryValue;
}

export async function addProduct(data : ProductData) {
    try {
        const result = safeParse(DraftProductSchema, {
            name: data.name,
            price: Number(data.price)
        })
        if(result.success) {
            const url = `${import.meta.env.VITE_API_URL}/api/v1/products`
            await axios.post(url, {
                name: result.output.name,
                price: result.output.price
            })
            
        } else {
            throw new Error("Error en la validacion de datos")
        }
        
    } catch (error) {
        console.log(error);
        
    }    
}

export async function getProducts() {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/v1/products/`
        const {data} = await axios.get(url)
        const result = safeParse(ProductsSchema, data.data)
        if(result.success) {
            return result.output
        } else {
            throw new Error("Error en la validacion de datos")
        }
    } catch (error) {
        console.log(error);
        return []
    }

}

export async function getProductById(id : Product['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/v1/products/${id}`
        const {data} = await axios.get(url)
        const result = safeParse(ProductSchema, data.data)        
        if(result.success) {
            return result.output
        } else {
            throw new Error("Error en la validacion de datos")
        }
    } catch (error) {
        console.log(error);
        return []
    }

}
export async function updateProduct(data : ProductData, id: Product['id']) {
    try {
        const result = safeParse(ProductSchema, {
            id,
            name: data.name,
            price: Number(data.price),
            availability: toBoolean(data.availability.toString())
        })
        
        if(result.success) {
            const url = `${import.meta.env.VITE_API_URL}/api/v1/products/${id}`
            await axios.put(url, result.output)
        } else {
            throw new Error("Error en la validacion de datos")
        }
    } catch (error) {
        console.log(error);
        return []
    }

}

export async function deleteProduct(id : Product['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/v1/products/${id}`
        await axios.delete(url)
    }   catch (error) {
        console.log(error);
        
    }    
}

export async function updateProductAvailability(id: Product['id']) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/v1/products/${id}`
        await axios.patch(url)
    } catch (error) {
        console.log(error);
        
    }
}