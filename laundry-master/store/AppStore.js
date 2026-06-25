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
  (id, customerName, service, weight, total, isDone)
  VALUES (?, ?, ?, ?, ?, ?)`,
  [
    order.id,
    order.customerName,
    order.service,
    order.weight,
    order.total,
    order.isDone ? 1 : 0,
  ]
);

  const data = await db.getAllAsync('SELECT * FROM orders');
  setOrders(data);

}, []);

const toggleOrderDone = useCallback(async (orderId) => {

  const db = getDB();

  await db.runAsync(
    'UPDATE orders SET isDone = 1 WHERE id = ?',
    [orderId]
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
    SET customerName=?, service=?, weight=?, total=?
    WHERE id=?`,
    [
      nextOrderFields.customerName,
      nextOrderFields.service,
      nextOrderFields.weight,
      nextOrderFields.total,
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