import axios from "axios";
import { useEffect, useState } from "react";
import "./Productlist.css";
import { Link } from "react-router-dom";

const Productlist = () => {
    let [categorylist, setCategorylist] = useState([]);
    let [products, setProducts] = useState([]);
    let [category, setCategory] = useState("");
    let [search, setSearch] = useState("");
    let [page, setPage] = useState(1);
    let [btns, setBtns] = useState(0);
    let perpage = 10;

    useEffect(() => {
        async function datacategories() {
            let { data } = await axios.get(
                "https://dummyjson.com/products/category-list"
            );
            setCategorylist(data);
        }
        datacategories();
    }, []);

    useEffect(() => {
        async function threeapi() {
            let api;

            if (category) {
                api = `https://dummyjson.com/products/category/${category}`;
            } else if (search) {
                api = `https://dummyjson.com/products/search?q=${search}`;
            } else {
                api = `https://dummyjson.com/products`;
            }

            let { data } = await axios.get(api);

            let allproducts = data.products || [];
            setBtns(allproducts.length);

            let pagination = allproducts.slice(
                (page - 1) * perpage,
                page * perpage
            );

            setProducts(pagination);
        }

        threeapi();
    }, [category, search, page]);

    let viewButtons = Math.ceil(btns / perpage);

    return (
        <>
            <center>
                <h1>Products data</h1>
            </center>

            {/* FILTER BAR */}
            <div className="filter-bar">

                <div className="search-box">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search items..."
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCategory("");
                            setPage(1);
                        }}
                    />
                </div>

                <select
                    className="category-select"
                    onChange={(e) => {
                        setCategory(e.target.value);
                        setSearch("");
                        setPage(1);
                    }}
                >
                    <option value="">ALL CATEGORIES</option>
                    {categorylist.map((item, i) => (
                        <option value={item} key={i}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            {/* PRODUCTS */}
            <div className="product-container">
                {products.map((item) => (
                    <Link
                        key={item.id}
                        to={`/products/${item.id}`}
                        className="product-link"
                    >
                        <div className="product-card">
                            <img src={item.thumbnail} alt={item.title} />
                            <h3 className="product-title">{item.title}</h3>
                            <p className="product-desc">{item.description}</p>
                            <div className="product-price">₹ {item.price}</div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* PAGINATION */}
            <div className="pagination">
                {viewButtons > 0 &&
                    Array.from({ length: viewButtons }, (_, i) => i + 1).map(
                        (btn) => (
                            <button
                                key={btn}
                                onClick={() => setPage(btn)}
                                className={page === btn ? "active" : ""}
                            >
                                {btn}
                            </button>
                        )
                    )}
            </div>
        </>
    );
};

export default Productlist;