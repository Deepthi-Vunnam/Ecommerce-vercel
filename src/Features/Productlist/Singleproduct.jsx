import axios from "axios";
import { useEffect, useState } from "react";

import {
    useParams,
    Link
} from "react-router-dom";

import {
    useDispatch,
    useSelector
} from "react-redux";

import {
    ADDCART,
    REMOVECART
} from "../../Redux/Cart/CartSlice";

export const Singleproduct = () => {

    let dispatch = useDispatch();

    let cartData = useSelector(
        state => state.cart
    );

    let { id } = useParams();

    let [singlepro, setSinglePro] = useState({});

    useEffect(() => {

        async function singleP() {

            let { data } = await axios.get(
                `https://dummyjson.com/products/${id}`
            );

            setSinglePro(data);
        }

        singleP();

    }, [id]);

    // Check product already exists in cart

    let existingProduct = cartData.find(
        item => item.id === singlepro.id
    );

    return (

        <div className="container mt-5">

            <div className="row align-items-center shadow p-4 rounded bg-light">

                {/* Image */}

                <div className="col-md-5 text-center">

                    {
                        singlepro.thumbnail && (

                            <img
                                src={singlepro.thumbnail}
                                alt={singlepro.title}
                                className="img-fluid rounded"
                                style={{
                                    maxHeight: "300px",
                                    objectFit: "cover"
                                }}
                            />

                        )
                    }

                </div>

                {/* Details */}

                <div className="col-md-7">

                    <h2 className="fw-bold mb-3">
                        {singlepro.title}
                    </h2>

                    <p className="text-muted">
                        {singlepro.description}
                    </p>

                    <h4 className=" mb-3">
                        ₹ {singlepro.price}
                    </h4>

                    <div>

                        {
                            existingProduct ? (

                                <Link
                                    to="/cart"
                                    className="btn btn-primary px-4"
                                >
                                    Go To Cart
                                </Link>

                            ) : (

                                <button
                                    className="btn btn-primary px-4"
                                    onClick={() =>
                                        dispatch(
                                            ADDCART(singlepro)
                                        )
                                    }
                                >
                                    🛒 Add To Cart
                                </button>

                            )
                        }

                        <button
                            className="btn btn-outline-danger px-4 ms-3"
                            onClick={() =>
                                dispatch(
                                    REMOVECART(singlepro.id)
                                )
                            }
                        >
                            ❌ Remove
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};