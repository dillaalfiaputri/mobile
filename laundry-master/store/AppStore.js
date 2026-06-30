import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getDB } from '../database/db';

const defaultRates = {
  cuci: 5000,
  setrika: 7000,
  lengkap: 9000,
};

const AppStoreContext = createContext(null);

export function AppStoreProvider({ children }) {
  const [isReady, setIsReady] = useState(false);
  const [orders, setOrders] = useState([]);
  const [rates, setRatesState] = useState(defaultRates);

useEffect(() => {
  let cancelled = false;

  async function load() {
    try {
      const db = getDB();

      const ordersData = await db.getAllAsync(
        'SELECT * FROM orders'
      );

      if (!cancelled) {
        setOrders(ordersData);
        setIsReady(true);
      }

    } catch (e) {
      console.log(e);
    }
  }

  load();

  return () => {
    cancelled = true;
  };
}, []);

const addOrder = useCallback(async (order) => {
  const db = getDB();

await db.runAsync(
  `INSERT INTO orders 
  (id, customerName, phone, serviceId, serviceName, weight, totalPrice, receivedDate, receivedAt, estimatedDate, estimatedAt, createdAt, isDone, completedAt)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  [
    order.id,
    order.customerName,
    order.phone,
    order.serviceId,
    order.serviceName,
    order.weight,
    order.totalPrice,
    order.receivedDate,
    order.receivedAt,
    order.estimatedDate,
    order.estimatedAt,
    order.createdAt,
    order.isDone ? 1 : 0,
    order.completedAt,
  ]
);

  const data = await db.getAllAsync('SELECT * FROM orders');
  setOrders(data);

}, []);

const toggleOrderDone = useCallback(async (orderId) => {

  const db = getDB();
  
  const dataOrder = await db.getAllAsync('SELECT isDone FROM orders WHERE id = ?', [orderId]);
  if (dataOrder.length === 0) return;
  
  const currentIsDone = dataOrder[0].isDone;
  const nextIsDone = currentIsDone ? 0 : 1;
  const nextCompletedAt = nextIsDone ? Date.now() : null;

  await db.runAsync(
    'UPDATE orders SET isDone = ?, completedAt = ? WHERE id = ?',
    [nextIsDone, nextCompletedAt, orderId]
  );

  const data = await db.getAllAsync(
    'SELECT * FROM orders'
  );

  setOrders(data);

}, []);

const updateOrder = useCallback(async (orderId, nextOrderFields) => {

  const db = getDB();

  await db.runAsync(
    `UPDATE orders
    SET customerName=?, phone=?, serviceId=?, serviceName=?, weight=?, totalPrice=?, receivedDate=?, receivedAt=?, estimatedDate=?, estimatedAt=?, createdAt=?
    WHERE id=?`,
    [
      nextOrderFields.customerName,
      nextOrderFields.phone,
      nextOrderFields.serviceId,
      nextOrderFields.serviceName,
      nextOrderFields.weight,
      nextOrderFields.totalPrice,
      nextOrderFields.receivedDate,
      nextOrderFields.receivedAt,
      nextOrderFields.estimatedDate,
      nextOrderFields.estimatedAt,
      nextOrderFields.createdAt,
      orderId
    ]
  );

  const data = await db.getAllAsync(
    'SELECT * FROM orders'
  );

  setOrders(data);

}, []);

const deleteOrder = useCallback(async (orderId) => {
  const db = getDB();

  await db.runAsync(
    'DELETE FROM orders WHERE id=?',
    [orderId]
  );

  const data = await db.getAllAsync('SELECT * FROM orders');
  setOrders(data);

}, []);

  const setRates = useCallback((nextRates) => {
    setRatesState((prev) => ({ ...prev, ...nextRates }));
  }, []);

  const value = useMemo(
    () => ({
      isReady,
      orders,
      rates,
      addOrder,
      toggleOrderDone,
      updateOrder,
      deleteOrder,
      setRates,
    }),
    [addOrder, deleteOrder, isReady, orders, rates, setRates, toggleOrderDone, updateOrder]
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) {
    throw new Error('useAppStore must be used within AppStoreProvider');
  }
  return ctx;
}