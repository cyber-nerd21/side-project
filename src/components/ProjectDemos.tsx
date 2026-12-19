"use client";

import { useState } from "react";
import { Check, Minus, Package, Plus } from "lucide-react";

// Monthly revenue in thousands of rupees, on the same scale for both years.
const sales = [
  { year: 2024, amounts: [26, 35, 32, 45, 29, 38, 42, 36, 54, 50, 58, 52] },
  { year: 2025, amounts: [30, 41, 36, 45, 51, 40, 49, 60, 54, 68, 61, 78] },
];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function SalesDashboard() {
  const [period, setPeriod] = useState(sales[1]);
  const total = period.amounts.reduce((sum, amount) => sum + amount, 0) * 1000;
  const points = period.amounts.map((amount, i) => ({ x: i * 22, y: 85 - amount }));
  const line = points.map(({ x, y }) => `${x},${y}`).join(" ");

  return (
    <div className="demo sales-demo">
      <div className="demo-row">
        <span>Revenue</span>
        <div className="year-switch" role="group" aria-label="Sales year">
          {sales.map((item) => (
            <button type="button" key={item.year} aria-pressed={period.year === item.year}
              onClick={() => setPeriod(item)}>{item.year}</button>
          ))}
        </div>
      </div>
      <strong aria-live="polite">₹{total.toLocaleString("en-IN")}</strong>
      <svg className="sales-chart" viewBox="-12 0 266 105" role="img"
        aria-label={`Monthly sales in ${period.year}, in thousands of rupees. ${period.amounts.map((v, i) => `${months[i]} ${v}`).join(", ")}`}>
        <defs>
          <linearGradient id="sales-fill" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".32" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".02" />
          </linearGradient>
        </defs>
        <path d="M0 21H242 M0 53H242 M0 85H242" stroke="#d4dff4" strokeDasharray="3 3" />
        <polygon points={`0,85 ${line} 242,85`} fill="url(#sales-fill)" />
        <polyline points={line} stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
        {points.map(({ x, y }, i) => (
          <g key={months[i]}>
            <title>{`${months[i]} · ₹${period.amounts[i]},000`}</title>
            <circle cx={x} cy={y} r="3" fill="white" stroke="currentColor" strokeWidth="2" />
            {(i % 3 === 0 || i === 11) && <text x={x} y="102" textAnchor="middle">{months[i]}</text>}
          </g>
        ))}
      </svg>
    </div>
  );
}

const capacity = 12;
const reorderAt = 4;

export function InventoryTracker() {
  const [stock, setStock] = useState(6);
  const status = stock === 0 ? "Out of stock" : stock <= reorderAt ? "Reorder now" : "In stock";

  return (
    <div className="demo inventory-demo" data-low={stock <= reorderAt}>
      <div className="product"><Package aria-hidden="true" size={21} /> Wireless mouse</div>
      <div className="demo-row">
        <strong aria-live="polite">{stock} <small>{stock === 1 ? "unit" : "units"}</small></strong>
        <div className="stock-controls">
          <button type="button" aria-label="Remove one unit" disabled={!stock}
            onClick={() => setStock(stock - 1)}><Minus size={16} /></button>
          <button type="button" aria-label="Add one unit" disabled={stock === capacity}
            onClick={() => setStock(stock + 1)}><Plus size={16} /></button>
        </div>
      </div>
      <div className="stock-meter" aria-hidden="true">
        {Array.from({ length: capacity }, (_, i) => <span key={i} data-filled={i < stock} />)}
      </div>
      <div className="demo-row">
        <span className="stock-status" role="status">{status}</span>
        <span>Reorder at {reorderAt}</span>
      </div>
    </div>
  );
}

const tasks = ["Send proposal", "Schedule a demo", "Follow up on quote"];

export function TaskManager() {
  const [completed, setCompleted] = useState(() => tasks.map((_, index) => index === 0));
  const count = completed.filter(Boolean).length;

  return (
    <div className="demo tasks-demo">
      <div className="demo-row">
        <span>Today’s tasks</span>
        <span aria-live="polite">{count} of {tasks.length} done</span>
      </div>
      <progress aria-label="Task completion" value={count} max={tasks.length} />
      {tasks.map((task, i) => (
        <label key={task}>
          <input type="checkbox" checked={completed[i]}
            onChange={() => setCompleted(completed.map((done, index) => index === i ? !done : done))} />
          <Check aria-hidden="true" size={13} strokeWidth={3} />
          <span>{task}</span>
        </label>
      ))}
    </div>
  );
}
