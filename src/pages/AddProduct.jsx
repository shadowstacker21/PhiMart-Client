import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import apiClient from "../Services/api-client";
import authApiClient from "../Services/auth-api-client";

const AddProduct = () => {
    const {
        register,
        handleSubmit,
        formState:{errors},
         }=useForm();
    const [categories,setCategories]  = useState([])  
    const [productId,setProductId] = useState(null)
    const [previewImages,setPreviewImages]=useState([])
    const [images,setImages]=useState([])
    const [loading,setLoading]=useState(false)
    // Fetch Categories
    useEffect(()=>{
        apiClient.get("/categories/")
        .then(res=>{
            setCategories(res.data)
        })
    },[])
    // Submit Product Details Add
    const handleProductAdd=async(data)=>{
        try{
            const productRes = await authApiClient.post("/products/",data)
            setProductId(productRes.data.id);
        }catch(error){
            console.log("Error Adding Product",error);
        }
    }
    // Handle Image Change
    const handleImageChange=(e)=>{
         const files = Array.from(e.target.files)
         setImages(files)
         setPreviewImages(files.map((file)=>URL.createObjectURL(file)))
         
    }
    // Handle Image Upload
    const handleUpload = async()=>{
           if(!images.length) return alert("Please select images")
           setLoading(true)
            try{
               for(const image of images){
                const formData= new FormData()
                formData.append("image",image)
                console.log(formData);
                 await authApiClient.post(`/products/${productId}/images/`,formData)
                 
               }
               setLoading(false)
               alert("Images uploaded Successfully")
            }catch(error){
                console.log("Error Uploading image",error);
            }
    }
    return (
        <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Add New Product</h2>
            {!productId ?(
            <form onSubmit={handleSubmit(handleProductAdd)} action="" className="space-y-4">
              <div>
                 <label className="block text-sm font-medium" htmlFor="">Product Name</label>
                 <input
                 {...register("name",{required:true})}
                 className="input input-bordered w-full"
                 placeholder="Product Name"
                  type="text"
                   
                   />
                   {errors.name&&(
                    <p className="text-red-500 text-xs">This field is required</p>
                   )}
              </div>
              <div>
                <label className="block text-sm font-medium" htmlFor="">Description</label>
                <textarea 
                 {...register("description",{required:true})}
                 className="textarea textarea-bordered w-full"
                 placeholder="Description"
                ></textarea>
                 {errors.description&&(
                    <p className="text-red-500 text-xs">This field is required</p>
                   )}
              </div>
               <div>
                <label className="block text-sm font-medium" htmlFor="">Price</label>
                <input 
                 {...register("price",{required:true,validate:(value)=>{
                    const parsedValue=parseFloat(value)
                    return !isNaN(parsedValue)
                 }})}
                 className="input input-bordered w-full"
                 placeholder="Price"
                 type="text"
                ></input>
                 {errors.price&& errors.price.type==="required"&&(
                    <p className="text-red-500 text-xs">This field is required</p>
                   )}
                 {errors.price&& errors.price.type==="validate"&&(
                    <p className="text-red-500 text-xs">Please Enter a Valid number</p>
                   )}
              </div>
              <div>
                 <label className="block text-sm font-medium" htmlFor="">Stock Quantity</label>
                 <input
                 {...register("stock",{required:true})}
                 className="input input-bordered w-full"
                  type="number"
                   
                   />
                   {errors.stock&&(
                    <p className="text-red-500 text-xs">This field is required</p>
                   )}
              </div>
              {/* Dropdown for Category Select */}
              <div>
                <label className="block text-sm font-medium" htmlFor="">Category</label>
                <select
                {...register("category",{required:true})}
                className="select select-bordered w-full"
                >
                    <option value="">Select a category</option>
                    {categories.map((cat)=>(
                        <option key={cat.id} value={cat.id}>
                            {cat.name}
                        </option>
                    ))}

                </select>
                {errors.category&&(
                    <p className="text-red-500 text-xs">This field is required</p>
                   )}

              </div>
              <button type="submit" className="btn btn-primary w-full">
                Add Product
              </button>
            </form>) :(
                   <div>
                     <h3 className="text-lg font-medium mb-2">Upload Product Images</h3>
                     <input 
                       type="file"
                       multiple
                       accept="image/*"
                       className="file-input file-input-bordered w-full" 
                       onChange={handleImageChange}
                     />
                     {previewImages.length>0&&(

                     <div className="flex gap-2 mt-2">
                        {previewImages.map((src,index)=>(
                            <img key={index} src={src} alt="Preview" className="w-16 h-16 rounded-md object-cover"/>
                        ))}
                     </div>
                     )}
                        <button disabled={loading} onClick={handleUpload} className="btn btn-primary w-full mt-2">
                           {loading?"Uploading images...":" Upload Images"}
                            </button>
                    
                   </div>
                )}
            
        </div>
    );
};

export default AddProduct;
