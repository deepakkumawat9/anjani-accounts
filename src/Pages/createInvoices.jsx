import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { createInvoice, createInvoiceItem } from "../Api/userApi";


const CreateInvoice = ({ onUserCreated }) => {
  const initialState = {
    customer_id: "",
    invoice_number: "",
    date_issued: "",
    due_date: "",
    billing_address: "",
    shipping_address: "",
    buyer_gst_number: "",
    seller_name: "",
    seller_address: "",
    seller_gst_number: "",
    seller_contact_email: "",
    seller_contact_phone: "",
    payment_method: "",
    payment_status: "",
    payment_date: "",
    transaction_id: "",
    discount: "",
    shipping_charge: "",
    currency: "INR",
    items: [
      {
        product_id: "",
        description: "",
        quantity: "",
        unit_price: "",
        tax_percentage: "",
      },
    ],
  };

  const [formData, setFormData] = useState(initialState);
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (index, e) => {
    const { name, value } = e.target;
    const updatedItems = [...formData.items];
    updatedItems[index][name] = value;
    setFormData({ ...formData, items: updatedItems });
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [
        ...formData.items,
        {
          product_id: "",
          description: "",
          quantity: "",
          unit_price: "",
          tax_percentage: "",
        },
      ],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const invoicePayload = {
        ...formData,
        customer_id: parseInt(formData.customer_id),
        invoice_number: parseInt(formData.invoice_number),
        discount: parseFloat(formData.discount || 0),
        shipping_charge: parseFloat(formData.shipping_charge || 0),
        items: undefined, // ⚠️ remove from main invoice payload
      };

      // 1. Create invoice
      const invoiceRes = await createInvoice(invoicePayload);
      const invoice_id = invoiceRes?.data?.id || invoiceRes?.id;

      if (!invoice_id) throw new Error("Invoice ID not returned from API.");

      // 2. Create items
      for (const item of formData.items) {
        await createInvoiceItem({
          invoice_id,
          product_id: parseInt(item.product_id),
          description: item.description,
          quantity: parseInt(item.quantity),
          unit_price: parseFloat(item.unit_price),
          tax_percentage: parseFloat(item.tax_percentage),
        });
      }

      // 3. Success
      setShowPopup(true);
      setFormData(initialState);
      onUserCreated?.();
    } catch (err) {
      console.error("Invoice submission failed:", err.message);
    }
  };

  return (
    <>
      <div className="popup-overlay-create" onClick={() => onUserCreated?.()}>
        <div
          className="popup-content-box"
          onClick={(e) => e.stopPropagation()}
          style={{
            backgroundColor: "#f3f3f3",
            padding: "0",
            maxWidth: "1000px",
            width: "100%",
            borderRadius: "10px",
            overflow: "hidden",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            maxHeight: "90vh",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "#fff",
              padding: "15px 20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexShrink: 0,
            }}
          >
            <h3 style={{ margin: 0 }}>
              <FaPlus style={{ marginRight: "8px" }} />
              Add New Invoice
            </h3>
            <button
              onClick={() => onUserCreated?.()}
              className="popup-close-icon"
              style={{
                background: "transparent",
                border: "none",
                fontSize: "20px",
                color: "red",
                cursor: "pointer",
              }}
            >
              <CiCircleRemove />
            </button>
          </div>

          {/* Scrollable Form */}
          <div
            style={{
              overflowY: "auto",
              padding: "30px",
              backgroundColor: "#f3f3f3",
            }}
          >
            <form onSubmit={handleSubmit} className="popup-form">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "20px",
                }}
              >
                {Object.entries(initialState)
                  .filter(([key]) => key !== "items")
                  .map(([key]) => (
                    <div key={key}>
                      <label>{key.replace(/_/g, " ").toUpperCase()}</label>
                      <input
                        type={
                          key.includes("date")
                            ? "date"
                            : key.includes("id") || key === "discount" || key === "shipping_charge"
                              ? "number"
                              : "text"
                        }
                        name={key}
                        value={formData[key]}
                        onChange={handleChange}
                        required={key !== "payment_date" && key !== "transaction_id"}
                      />
                    </div>
                  ))}
              </div>

              <h4 style={{ marginTop: "30px" }}>Invoice Items</h4>
              {formData.items.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, 1fr)",
                    gap: "10px",
                    marginBottom: "15px",
                  }}
                >
                  {["product_id", "description", "quantity", "unit_price", "tax_percentage"].map(
                    (field) => (
                      <input
                        key={field}
                        name={field}
                        placeholder={field.replace(/_/g, " ")}
                        value={item[field]}
                        type={field === "description" ? "text" : "number"}
                        onChange={(e) => handleItemChange(idx, e)}
                        required
                      />
                    )
                  )}
                </div>
              ))}
              <button type="button" onClick={addItem} style={{ marginBottom: "20px" }}>
                + Add Item
              </button>

              <button type="submit" className="popup-submit-btn">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div className="popup-overlay-create">
          <div className="popup-content-box" style={{ textAlign: "center", maxWidth: "400px" }}>
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Invoice Created</h3>
            <p>Invoice and items submitted successfully.</p>
            <button className="popup-submit-btn" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateInvoice;
