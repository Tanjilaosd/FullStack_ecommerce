import axios from 'axios';
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext()

export const ShopContextProvider = (props) => {
    const currency = "$"
    const delivery_fee = 10
    const backURL = "https://fullstack-ecommerce-obdx.onrender.com";

    const [search, setSearch] = useState('')
    const [showSearch, setShowSearch] = useState(false)
    const [cartItems, setCartItems] = useState({})
    const [products, setProducts] = useState([]);
    const [token, setToken] = useState('')
    const navigate = useNavigate()

    const addToCart = async (itemId, size) => {
        if (!size) {
            toast.error("Select Product size")
            return;
        }

        let cartData = structuredClone(cartItems)

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            } else {
                cartData[itemId][size] = 1;
            }
        } else {
            cartData[itemId] = {}
            cartData[itemId][size] = 1
        }
        setCartItems(cartData)

        if (token) {
            try {
                await axios.post(backURL + "/api/cart/add", { itemId, size }, {
                    headers: { Authorization: `Bearer ${token}` }
                })
            } catch (error) {
                console.log(error)
                toast.error(error.message)
            }
        }
    }

    const updateCart = async (itemId, size, quantity) => {
        let cartData = structuredClone(cartItems)
        const qty = Number(quantity)

        if (!cartData[itemId]) return

        if (!qty || qty <= 0) {
            delete cartData[itemId][size]
            if (Object.keys(cartData[itemId]).length === 0) {
                delete cartData[itemId]
            }
        } else {
            cartData[itemId][size] = qty
        }
        setCartItems(cartData)

        if (token) {
            try {
                await axios.post(backURL + "/api/cart/update",
                    { itemId, size, quantity: qty > 0 ? qty : 0 },
                    { headers: { Authorization: `Bearer ${token}` } }
                )
            } catch (error) {
                console.log(error)
                toast.error(error.message)
            }
        }
    }

    const getCartCount = () => {
        let totalCount = 0;
        for (const items in cartItems) {
            for (const item in cartItems[items]) {
                if (cartItems[items][item] > 0) {
                    totalCount += cartItems[items][item];
                }
            }
        }
        return totalCount;
    };

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const items in cartItems) {
            const itemInfo = products.find(
                (product) => product._id === items
            );
            if (!itemInfo) continue;
            for (const item in cartItems[items]) {
                if (cartItems[items][item] > 0) {
                    totalAmount += itemInfo.price * cartItems[items][item];
                }
            }
        }
        return totalAmount;
    };

    const getProducts = async () => {
        try {
            const res = await fetch(backURL + '/api/product/list');
            const response = await res.json();
            if (response.success) {
                setProducts(response.products)
            } else {
                toast.error(response.message)
            }
        } catch (err) {
            console.log("ERROR:", err);
            toast.error(err.message)
        }
    };

    useEffect(() => {
        getProducts()
    }, [])

    useEffect(() => {
        if (!token && localStorage.getItem("token")) {
            setToken(localStorage.getItem("token"))
        }
    }, [])

    // Load cart from backend when logged in
    useEffect(() => {
        const authToken = token || localStorage.getItem("token")
        if (!authToken) return
        const fetchCart = async () => {
            try {
                const { data } = await axios.post(
                    backURL + "/api/cart/get",
                    {},
                    { headers: { Authorization: `Bearer ${authToken}` } }
                )
                if (data.success) {
                    setCartItems(data.cartData || {})
                }
            } catch (error) {
                console.log(error)
            }
        }
        fetchCart()
    }, [token])

    const value = {
        products, currency, delivery_fee,
        search, setSearch, showSearch, setShowSearch,
        cartItems, setCartItems, addToCart, updateCart,
        getCartCount, getCartAmount, navigate, backURL, token, setToken
    }
    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}
