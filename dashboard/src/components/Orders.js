import React, { useEffect, useState, useMemo, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ReceiptLongOutlined } from "@mui/icons-material";
import {
  Box,
  Button,
  Chip,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
} from "@mui/material";
import GeneralContext from "./GeneralContext";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";

const Orders = () => {
  const { ordersVersion } = useContext(GeneralContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filter states
  const [modeFilter, setModeFilter] = useState("ALL");
  const [stockFilter, setStockFilter] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Sort states
  const [orderBy, setOrderBy] = useState("createdAt");
  const [orderDirection, setOrderDirection] = useState("desc");

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${API_URL}/allOrders`, { withCredentials: true })
      .then((response) => {
        setOrders(Array.isArray(response.data) ? response.data : []);
        setError("");
      })
      .catch(() => setError("Unable to load orders right now."))
      .finally(() => setLoading(false));
  }, [ordersVersion]);

  const handleRequestSort = (column) => {
    const isSameColumn = orderBy === column;
    setOrderDirection(isSameColumn && orderDirection === "asc" ? "desc" : "asc");
    setOrderBy(column);
  };

  const resetFilters = () => {
    setModeFilter("ALL");
    setStockFilter("");
    setFromDate("");
    setToDate("");
  };

  const hasActiveFilters =
    modeFilter !== "ALL" || stockFilter.trim() !== "" || fromDate !== "" || toDate !== "";

  const filteredAndSortedOrders = useMemo(() => {
    const search = stockFilter.trim().toLowerCase();
    const fromMs = fromDate ? new Date(`${fromDate}T00:00:00`).getTime() : null;
    const toMs = toDate ? new Date(`${toDate}T23:59:59.999`).getTime() : null;

    const filtered = orders.filter((order) => {
      if (modeFilter !== "ALL" && order.mode !== modeFilter) {
        return false;
      }
      if (search && !String(order.name || "").toLowerCase().includes(search)) {
        return false;
      }
      if (fromMs !== null || toMs !== null) {
        const placedMs = order.createdAt ? new Date(order.createdAt).getTime() : 0;
        if (fromMs !== null && placedMs < fromMs) return false;
        if (toMs !== null && placedMs > toMs) return false;
      }
      return true;
    });

    const getSortValue = (order) => {
      switch (orderBy) {
        case "name":
          return String(order.name || "");
        case "mode":
          return String(order.mode || "");
        case "qty":
          return Number(order.qty || 0);
        case "price":
          return Number(order.price || 0);
        case "value":
          return Number(order.qty || 0) * Number(order.price || 0);
        case "createdAt":
        default:
          return order.createdAt ? new Date(order.createdAt).getTime() : 0;
      }
    };

    return [...filtered].sort((a, b) => {
      const aVal = getSortValue(a);
      const bVal = getSortValue(b);

      if (typeof aVal === "string" && typeof bVal === "string") {
        const cmp = aVal.localeCompare(bVal);
        return orderDirection === "asc" ? cmp : -cmp;
      }
      const diff = aVal - bVal;
      return orderDirection === "asc" ? diff : -diff;
    });
  }, [orders, modeFilter, stockFilter, fromDate, toDate, orderBy, orderDirection]);

  if (loading) {
    return <p style={{ color: "#7c8798" }}>Loading orders...</p>;
  }

  if (error) {
    return <p className="auth-error">{error}</p>;
  }

  if (orders.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <ReceiptLongOutlined fontSize="large" />
        </div>
        <h4>No orders placed yet</h4>
        <p>
          Select any stock from your watchlist on the left to place a Buy or Sell
          order.
        </p>
        <Link to="/" className="btn btn-blue">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const headCells = [
    { id: "name", label: "Instrument", align: "left" },
    { id: "mode", label: "Type", align: "left" },
    { id: "qty", label: "Qty.", align: "right" },
    { id: "price", label: "Price", align: "right" },
    { id: "value", label: "Value", align: "right" },
    { id: "status", label: "Status", align: "right", sortable: false },
    { id: "createdAt", label: "Placed", align: "right" },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h2 className="title">
            Orders ({filteredAndSortedOrders.length}
            {hasActiveFilters ? ` of ${orders.length}` : ""})
          </h2>
          <p className="subtitle">
            Full order history with filtering by type, stock, and date range
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <Paper
        elevation={0}
        sx={{
          p: 2,
          mb: 2.5,
          borderRadius: "12px",
          border: "1px solid #e5e9f0",
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          alignItems: "center",
        }}
      >
        <TextField
          select
          size="small"
          label="Type"
          value={modeFilter}
          onChange={(e) => setModeFilter(e.target.value)}
          sx={{ minWidth: 120 }}
        >
          <MenuItem value="ALL">All Types</MenuItem>
          <MenuItem value="BUY">BUY</MenuItem>
          <MenuItem value="SELL">SELL</MenuItem>
        </TextField>

        <TextField
          size="small"
          label="Stock name"
          placeholder="e.g. RELIANCE, TCS"
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          sx={{ minWidth: 180, flex: "1 1 180px" }}
        />

        <TextField
          size="small"
          type="date"
          label="From date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
          sx={{ minWidth: 155 }}
        />

        <TextField
          size="small"
          type="date"
          label="To date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
          sx={{ minWidth: 155 }}
        />

        {hasActiveFilters && (
          <Button
            variant="outlined"
            size="small"
            onClick={resetFilters}
            sx={{ textTransform: "none", borderRadius: "8px", height: 40 }}
          >
            Clear filters
          </Button>
        )}
      </Paper>

      {/* Orders MUI Table */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: "12px",
          border: "1px solid #e5e9f0",
          overflowX: "auto",
        }}
      >
        <Table size="medium" aria-label="Order history table">
          <TableHead sx={{ backgroundColor: "#f8fafc" }}>
            <TableRow>
              {headCells.map((cell) => (
                <TableCell
                  key={cell.id}
                  align={cell.align}
                  sx={{
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    color: "#7c8798",
                    whiteSpace: "nowrap",
                  }}
                >
                  {cell.sortable === false ? (
                    cell.label
                  ) : (
                    <TableSortLabel
                      active={orderBy === cell.id}
                      direction={orderBy === cell.id ? orderDirection : "asc"}
                      onClick={() => handleRequestSort(cell.id)}
                    >
                      {cell.label}
                    </TableSortLabel>
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAndSortedOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 5 }}>
                  <Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                      No orders match your current filters.
                    </Typography>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={resetFilters}
                      sx={{ textTransform: "none" }}
                    >
                      Reset filters
                    </Button>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              filteredAndSortedOrders.map((order) => {
                const isSell = order.mode === "SELL";
                const totalValue =
                  Number(order.qty || 0) * Number(order.price || 0);

                return (
                  <TableRow key={order._id} hover>
                    <TableCell sx={{ fontWeight: 600, color: "#1e293b" }}>
                      {order.name}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={order.mode}
                        size="small"
                        sx={{
                          fontWeight: 700,
                          fontSize: "0.7rem",
                          borderRadius: "6px",
                          backgroundColor: isSell ? "#fef2f2" : "#ecfdf5",
                          color: isSell ? "#dc2626" : "#16a34a",
                        }}
                      />
                    </TableCell>
                    <TableCell align="right" sx={{ fontVariantNumeric: "tabular-nums" }}>
                      {order.qty}
                    </TableCell>
                    <TableCell align="right" sx={{ fontVariantNumeric: "tabular-nums" }}>
                      ₹{Number(order.price || 0).toFixed(2)}
                    </TableCell>
                    <TableCell align="right" sx={{ fontVariantNumeric: "tabular-nums" }}>
                      ₹
                      {totalValue.toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </TableCell>
                    <TableCell align="right">
                      <Chip
                        label="EXECUTED"
                        size="small"
                        sx={{
                          fontWeight: 700,
                          fontSize: "0.7rem",
                          borderRadius: "6px",
                          backgroundColor: "#ecfdf5",
                          color: "#16a34a",
                        }}
                      />
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        color: "#7c8798",
                        fontSize: "0.78rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleString("en-IN")
                        : "-"}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default Orders;
