import React from "react";
import "../App.css";
import "../../src/Pages/style.css";

const CommonTable = ({
    data,                    // paginated array (e.g. paginatedPurchases)
    columns,                 // array of { header: string, accessor: string }
    currentPage,
    limit,
    totalPages,
    onPageChange,            // function that receives new page number (we pass setCurrentPage)
    showSerialNumber = true, // set false if you don't want S.No column
    renderActions = null,    // function(item) => JSX for actions (icons + onClick)
    emptyMessage = "No results found",
}) => {
    const colSpan =
        columns.length +
        (showSerialNumber ? 1 : 0) +
        (renderActions ? 1 : 0);

    return (
        <>
            <div
                className="table-wrapper"
                style={{
                    background: "#f9fbfd",
                    borderRadius: 12,
                    boxShadow: "0 1px 10px #e9eefa",
                }}
            >
                <table className="user-table">
                    <thead>
                        <tr style={{ background: "#fff" }}>
                            {showSerialNumber && <th>S.No</th>}
                            {columns.map((col, index) => (
                                <th key={index}>{col.header}</th>
                            ))}
                            {renderActions && (
                                <th style={{ textAlign: "center" }}>Actions</th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {data.length > 0 ? (
                            data.map((item, idx) => (
                                <tr key={item.id || idx}>
                                    {showSerialNumber && (
                                        <td>
                                            {(currentPage - 1) * limit + idx + 1}
                                        </td>
                                    )}
                                    {columns.map((col, index) => (
                                        <td key={index}>{item[col.accessor]}</td>
                                    ))}
                                    {renderActions && (
                                        <td
                                            className="actions"
                                            style={{ textAlign: "center" }}
                                        >
                                            {renderActions(item)}
                                        </td>
                                    )}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={colSpan}
                                    style={{ textAlign: "center", color: "red" }}
                                >
                                    {emptyMessage}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div
                style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    marginTop: 20,
                    gap: 10,
                }}
            >
                <button
                    onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    style={{
                        padding: "7px 18px",
                        borderRadius: 8,
                        background: "#eaf2fe",
                        fontWeight: 600,
                        color: "#3b82f6",
                    }}
                >
                    Prev
                </button>
                <span style={{ fontWeight: 500 }}>
                    Page {currentPage} of {totalPages}
                </span>
                <button
                    onClick={() =>
                        onPageChange(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages || totalPages === 0}
                    style={{
                        padding: "7px 18px",
                        borderRadius: 8,
                        background: "#eaf2fe",
                        fontWeight: 600,
                        color: "#3b82f6",
                    }}
                >
                    Next
                </button>
            </div>
        </>
    );
};

export default CommonTable;
