import React from 'react';

const OrderItem = ({item}) => {
    return (
       
             <tr className="border-b hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium">{item.product.name}</td>
                                    <td className="px-4 py-3 text-right">
                                        {item.price} tk
                                    </td>
                                    <td className="px-4 py-3 text-right"> {item.quantity} </td>
                                    <td className="px-4 py-3 text-right">
                                        {item.total_price} tk
                                    </td>
                                </tr>
       
    );
};

export default OrderItem;