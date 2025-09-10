import { useEffect, useState } from "react";
import OrderCart from "../components/Orders/OrderCart";
import authApiClient from "../Services/auth-api-client";

const Orders = () => {
     const [orders,setOrders]=useState([]);
     const [msg,setMsg]=useState("")
     useEffect(()=>{
      authApiClient.get("/orders/")
      .then(res=>setOrders(res.data))
      .catch((error)=>console.log(error))
     },[])
        

    const handleCancelOrder=async(orderId)=>{
        try{
            const response = await authApiClient.post(`/orders/${orderId}/cancel/`)
            if(response.status===200){
              setOrders(prevOrder=>prevOrder.map(order=>order.id===orderId?{...order,status:"Canceled"}:order))
            }
            setMsg("Order Cancel Successfully")
        }catch(error){
            console.log(error);
        }
    }
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6">Order Details</h1>
            {orders.map(order=>(
                <OrderCart key={order.id} order={order} onCancel={handleCancelOrder} msg={msg}/>
            ))}
        </div>
    );
};

export default Orders;