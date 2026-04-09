import React, { useEffect, useState } from "react";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import { FaPlus, FaSearch, FaEdit, FaTrash, FaEye } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../Api/userApi";
import "../Pages/style.css";

const LIMIT_OPTIONS = [10, 25, 50];

const ProductPage = () => {
    const [products, setProducts] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState("");
    const [limit, setLimit] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    const [showPopup, setShowPopup] = useState(false);
    const [viewProduct, setViewProduct] = useState(null);
    const [editProduct, setEditProduct] = useState(null);
    const [editFormData, setEditFormData] = useState({ name: "", price: "", description: "" });
    const [deleteProductData, setDeleteProductData] = useState(null);

    const fetchData = async () => {
        const res = await getProducts();
        if (res && Array.isArray(res)) {
            setProducts(res);
            setFiltered(res);
        }
    };

    useEffect(() => { fetchData(); }, []);

    useEffect(() => {
        if (!search.trim()) return setFiltered(products);
        setFiltered(
            products.filter(item =>
                Object.values(item).some(val =>
                    String(val).toLowerCase().includes(search.toLowerCase())
                )
            )
        );
        setCurrentPage(1);
    }, [search, products]);

    const paginated = filtered.slice((currentPage - 1) * limit, currentPage * limit);
    const totalPages = Math.ceil(filtered.length / limit) || 1;

    return (
        <>
            <Navbar />
            <Sidebar />
            <div className="user-management-container">
                <div className="header-section">
                    <h2>Product Management</h2>
                </div>

                <div className="user-topbar-row">
                    <button className="add-user-btn" onClick={() => setShowPopup(true)}><FaPlus /> Add Product</button>
                    <div className="user-search-box">
                        <FaSearch />
                        <input placeholder="Search product" value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <select value={limit} onChange={e => setLimit(Number(e.target.value))} className="user-limit-select">
                        {LIMIT_OPTIONS.map(l => <option key={l} value={l}>Show {l}</option>)}
                    </select>
                </div>

                <div className="table-wrapper">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>S.No</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Category</th>
                                <th>Status</th>
                                <th>Description</th>
                                <th style={{ textAlign: "center" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginated.length > 0 ? paginated.map((p, i) => (
                                <tr key={p.id}>
                                    <td>{(currentPage - 1) * limit + i + 1}</td>
                                    <td>{p.name}</td>
                                    <td>{p.price}</td>
                                    <td>{p.category}</td>
                                    <td>{p.status}</td>
                                    <td>{p.description}</td>
                                    <td className="actions">
                                        <FaEye onClick={() => setViewProduct(p)} className="icon" />
                                        <FaEdit onClick={() => { setEditProduct(p); setEditFormData(p); }} className="icon" />
                                        <FaTrash onClick={() => setDeleteProductData(p)} className="icon" />
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="5" style={{ textAlign: "center", color: "red" }}>No products found</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="pagination">
                    <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => Math.max(1, p - 1))}>Prev</button>
                    <span>Page {currentPage} of {totalPages}</span>
                    <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</button>
                </div>
            </div>

            {showPopup && (
                <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
                    <div className="popup-content-box" onClick={e => e.stopPropagation()}>
                        <button className="popup-close-icon" onClick={() => setShowPopup(false)}><CiCircleRemove /></button>
                        <h3>Add New Product</h3>
                        <form className="popup-form" onSubmit={async e => {
                            e.preventDefault();
                            await createProduct(editFormData);
                            setShowPopup(false);
                            fetchData();
                            setEditFormData({ name: "", price: "", category: "", status: "", description: "" });
                        }}>
                            {["name", "price", "category", "status", "description"].map(field => (
                                <div key={field}>
                                    <label>{field.toUpperCase()}</label>
                                    <input
                                        value={editFormData[field]}
                                        onChange={e => setEditFormData({ ...editFormData, [field]: e.target.value })}
                                        required
                                    />
                                </div>
                            ))}
                            <button type="submit" className="popup-submit-btn">Create Product</button>
                        </form>
                    </div>
                </div>
            )}

            {editProduct && (
                <div className="popup-overlay-create">
                    <div className="popup-content-box">
                        <button className="popup-close-icon" onClick={() => setEditProduct(null)}><CiCircleRemove /></button>
                        <h3>Edit Product</h3>
                        <form className="popup-form" onSubmit={async e => {
                            e.preventDefault();
                            await updateProduct(editProduct.id, editFormData);
                            setEditProduct(null);
                            fetchData();
                        }}>
                            {["name", "price", "description"].map(field => (
                                <div key={field}>
                                    <label>{field.toUpperCase()}</label>
                                    <input
                                        value={editFormData[field]}
                                        onChange={e => setEditFormData({ ...editFormData, [field]: e.target.value })}
                                        required
                                    />
                                </div>
                            ))}
                            <button type="submit" className="popup-submit-btn">Save Changes</button>
                        </form>
                    </div>
                </div>
            )}

            {viewProduct && (
                <div className="popup-overlay-create">
                    <div className="popup-content-box">
                        <button className="popup-close-icon" onClick={() => setViewProduct(null)}><CiCircleRemove /></button>
                        <h3>Product Details</h3>
                        <p><strong>Name:</strong> {viewProduct.name}</p>
                        <p><strong>Price:</strong> {viewProduct.price}</p>
                        <p><strong>Description:</strong> {viewProduct.description}</p>
                    </div>
                </div>
            )}

            {deleteProductData && (
                <div className="popup-overlay-create">
                    <div className="popup-content-box">
                        <h3>Confirm Delete</h3>
                        <p>Are you sure you want to delete <strong>{deleteProductData.name}</strong>?</p>
                        <div className="modal-btn-row">
                            <button className="cancel-btn" onClick={() => setDeleteProductData(null)}>Cancel</button>
                            <button className="delete-confirm" onClick={async () => {
                                await deleteProduct(deleteProductData.id);
                                setDeleteProductData(null);
                                fetchData();
                            }}>Yes, Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ProductPage;
