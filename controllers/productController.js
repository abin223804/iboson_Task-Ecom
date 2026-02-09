import Product from '../models/Product.js'

export const createProduct = async (req,res)=>{

    try {
        const product = new Product(req.body)
        await product.save();
        res.status(201).json(product)
        
    } catch (error) {
        res.status(400).json({error:error.message})
    }
}

export const getProducts= async(req,res)=>{

    const products= await Product.find();

    res.json(products)
}


export const getProductsById=async(req,res)=>{

    try {
        const product = await Product.findById(req.params.id)

        if(!product) return res.status(404).json({error:'Product not found'})

            res.json(product)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
}

export const updateProduct = async (req,res)=>{


    try {
        const product = await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})

        if(!product) return res.status(404).json({error:'Product not found'})

            res.json (product)
        
    } catch (error) {
        res.status(400).json({error:error.message})
    }
}

export const deleteProduct = async(req,res)=>{
    try {
        const product= await Product.findByIdAndDelete(req.params.id)
        if(!product) return res.status(404).json({error:'product not found'})
            res.json({message:'Product deleted'})
        
    } catch (error) {
        res.status(400).json({error:error.message})
    }
}