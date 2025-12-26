'use client'
import React, { useEffect, useState } from 'react'
import { getUserToken } from '@/app/Helpers/getUserToken'
import Image from 'next/image'
import { Order } from '@/interfaces/orders'

export default function AllOrders() {
    const [orders, setOrders] = useState<Order[]>([])
    const [loading, setLoading] = useState(true)

    async function getOrders() {
        try {
            const token = await getUserToken()
            if (!token) return

            const verifyResponse = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/verifyToken`, {
                headers: { token: token! }
            })
            const verifyData = await verifyResponse.json()
            
            const userId = verifyData.decoded?.id

            const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`)
            const data:Order[] = await response.json()
            console.log(data);
            
            setOrders(data)
        } catch (error) {
            console.error("Error fetching orders:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getOrders()
    }, [])

    if (loading) return <div className="p-10 text-center">Loading your orders...</div>

    return (
        <div className="container mx-auto p-5">
            <h2 className="text-2xl font-bold mb-6">My Orders History</h2>
            
            {orders.length === 0 ? (
                <div className="text-center p-10 border rounded-lg">
                    <p className="text-gray-500">You have not placed any orders yet.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order._id} className="border rounded-xl p-6 bg-white shadow-md">
                            
                            <div className="flex flex-wrap justify-between items-center gap-4 border-b pb-4 mb-4">
                                <div>
                                    <span className="text-xs font-mono text-gray-400 block mb-1">ORDER ID: #{order.id}</span>
                                    <span className="bg-gray-100 text-black text-xs font-semibold px-2.5 py-0.5 rounded">
                                        {order.paymentMethodType.toUpperCase()}
                                    </span>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-gray-500">Total Price</p>
                                    <p className="text-xl font-bold text-emerald-600">{order.totalOrderPrice} EGP</p>
                                </div>
                            </div>

                           
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {order.cartItems.map((item) => (
                                    <div key={item._id} className="flex gap-4 p-3 border rounded-lg bg-gray-50">
                                        <Image 
                                            src={item.product.imageCover} 
                                            alt={item.product.title} 
                                            className="w-20 h-20 object-contain bg-white rounded"
                                            width={80}
                                            height={80}
                                        />
                                        <div className="flex flex-col justify-center">
                                            <p className="text-sm text-gray-500 font-medium line-clamp-1">{item.product.title}</p>
                                            <p className="text-xs text-gray-500 italic">{item.product.brand.name}</p>
                                            <div className="flex justify-between items-center mt-2">
                                                <span className="text-xs font-bold">Qty: {item.count}</span>
                                                <span className="text-sm text-black font-bold">{item.price} EGP</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}