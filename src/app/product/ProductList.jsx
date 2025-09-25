"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import Image from "next/image";
import "../page.module.css"
export default function ProductList({ setTotal }) {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        axios.get("https://fakestoreapi.com/products")
            .then(res => {
                setProducts(res.data);
                setTotal(res.data.length);
                
            })
            .catch(err => console.error(err));
    }, []);
    // console.log("Fetched products:", total);
    return (
        <>
            {products.map(p => (
                <div key={p.id}>
                    <header>
                        <Image
                            src={p.image}
                            alt={p.title}
                            width={150}
                            height={150}
                            className="product-image"
                        />

                        <span><BookmarkBorderIcon /></span>
                    </header>
                    <footer>
                        <h2>{p.title.split(" ").length > 4
                            ? p.title.split(" ").slice(0, 4).join(" ") + "..."
                            : p.title}</h2>
                        <div>
                            <div style={{ display: "flex", gap: "10px" }}>
                                <span>₹{p.price}</span>
                                <span style={{ textDecoration: "line-through" }}>₹{p.price * 2}</span>
                                <span style={{ color: "green" }}>(50% off)</span>
                            </div>
                            <span><ShoppingBagIcon /></span>
                        </div>
                    </footer>
                </div>
            ))}
        </>
    );
}
