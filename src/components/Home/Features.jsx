import { FaShoppingCart } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { FaTags } from "react-icons/fa";
import { BsShieldLock } from "react-icons/bs";

const Features = () => {

    const features=[

        {
            icon: <FaShoppingCart className="text-red-400 text-4xl"/>,
            tilte:"Free Delievery",
            description:"Get your orders delievered at no extra cost, fast and hasle-free."
                        
        },
        {
            icon: <MdVerified className="text-red-400 text-4xl"/>,
            tilte:"Quality Gurantee",
            description:"We ensure top-notch quality for every product you purchase."
                        
        },
        {
            icon: <FaTags  className="text-red-400 text-4xl"/>,
            tilte:"Daily Offers.",
            description:"Exclusive discounts and special deals available every day."
                        
        },
        {
            icon: <BsShieldLock  className="text-red-400 text-4xl"/>,
            tilte:"100% Secure Payment",
            description:"Your Payment information is encrypted and completely secure."
                        
        },
    ]

    return (
       <section className="px-8 py-15 ">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
               {features.map((feature,index)=>(
                  <div key={index} className="flex flex-col items-center text-center">
                    {feature.icon}
                    <h3 className="text-lg font-semibold mt-2">{feature.tilte}</h3>
                    <p className="text-gray-500 text-sm ">
                       {feature.description}
                    </p>
                </div>
               ))}
           </div>
       </section>
    );
};

export default Features;