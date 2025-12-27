'use client'
import React, { useEffect, useState } from 'react'
import { getUserToken } from '@/app/Helpers/getUserToken'
import { Address, AddressResponse, UserInfo } from '@/interfaces'
import Loading from '@/app/loading'
import { PhoneCallIcon,Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Profile() {
    const [user, setUser] = useState<UserInfo | null>(null)
    const [addresses, setAddresses] = useState<Address[]>([])
    const [loading, setLoading] = useState(true)

    async function loadData() {
        try {
            setLoading(true)
            const token = await getUserToken()
        
                const resVerify = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/verifyToken`, {
                    headers: { token: token! }
                })
                const dataVerify = await resVerify.json()
                setUser(dataVerify.decoded)
            

            const resAddr = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses`, {
                headers: { token: token! }
            })
            const dataAddr: AddressResponse = await resAddr.json()
            setAddresses(dataAddr.data || [])

        } catch (error) {
            console.error("Error loading profile data:", error)
        } finally {
            setLoading(false)
        }
    }

    async function deleteAddress(addressId: string) {
        try {
            const token = await getUserToken()
            const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses/${addressId}`, {
                method: 'DELETE',
                headers: { token: token! }
            })
            const resData = await res.json()
            if (resData.status === "success") {
                loadData()
            }
        } catch (error) {
            console.error("Error deleting address:", error)
        }
    }

    useEffect(() => {
        loadData()
    }, [])

    if (loading) return <Loading/>

    return <>
  <div className="p-10 container mx-auto max-w-5xl">
            <h1 className="text-3xl font-bold mb-8 text-accent-foreground">My Profile</h1>
<div className="mb-10 p-6 border rounded-2xl shadow-sm bg-white flex flex-col md:flex-row items-center md:items-start gap-6">

    <div className="w-20 h-20 bg-gray-800 text-white rounded-full flex items-center justify-center text-3xl font-bold shadow-md shrink-0">
        {user?.name?.charAt(0).toUpperCase()}
    </div>

    <div className="flex-1 text-center md:text-left min-w-0 w-full">
        <h2 className="text-xl font-bold text-gray-900 truncate">{user?.name || "User Name"}</h2>
        <p className="text-gray-700 font-medium break-all md:break-normal">{user?.email}</p>
        <div className="mt-2 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded inline-block">
            Verified Account
        </div> 
    </div>

    <div className='flex flex-col sm:flex-row md:flex-col lg:flex-row justify-end items-center gap-2 w-full md:w-auto'>
        <Link href={'/allorders'} className="w-full md:w-auto">
            <Button className="w-full">My Orders</Button>
        </Link>
        <Link href={'/change-password'} className="w-full md:w-auto">
            <Button className='bg-accent text-accent-foreground hover:bg-gray-200 w-full whitespace-nowrap'>
                Change Password
            </Button>
        </Link>
    </div>
</div>
      <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-accent-foreground">Saved Shipping Addresses</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {addresses.length > 0 ? (
                    addresses.map((addr) => (
                        <div key={addr._id} className="p-5 border rounded-2xl bg-white shadow-sm hover:shadow-md transition-all border-l-4 border-l-accent-foreground">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-bold text-lg text-black">{addr.name}</h3>
                                    <p className="text-sm text-gray-500">{addr.city}</p>
                                </div>
                                <button 
                                    onClick={() => deleteAddress(addr._id)}
                                    className="text-red-500 hover:bg-red-50 p-2 rounded-full transition"
                                    title="Delete Address"
                                >
                                    <Trash2/>
                                </button>
                            </div>
                            
                            <div className="space-y-2 border-t pt-4">
                                <p className="text-sm text-gray-700">
                                    <span className="font-semibold text-gray-400 block text-xs uppercase">Details</span>
                                    {addr.details}
                                </p>
                                <p className="text-sm text-gray-700">
                                    <span className="font-semibold text-accent-foreground block text-xs uppercase">Phone</span>
                                    <span className=" font-medium flex items-center gap-1"><PhoneCallIcon className='text-accent-foreground size-4' /> {addr.phone}</span>
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full text-center py-20 bg-gray-50 border-2 border-dashed rounded-2xl text-gray-400">
                        <p className="text-lg">No addresses found in your account.</p>
                    </div>
                )}
            </div>
        </div>
    
    </>
}