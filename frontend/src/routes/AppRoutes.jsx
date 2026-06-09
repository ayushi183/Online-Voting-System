/**
 * App Routes Configuration
 * Defines all application routes using React Router v6.
 * All route components are wrapped within the global Layout wrapper.
 */
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import UserDashboard from '../pages/UserDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import Results from '../pages/Results';
import NotFound from '../pages/NotFound';
import Layout from '../layouts/Layout';

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route
        path="/login"
        element={
          <Layout>
            <Login />
          </Layout>
        }
      />
      <Route
        path="/register"
        element={
          <Layout>
            <Register />
          </Layout>
        }
      />
      <Route
        path="/dashboard"
        element={
          <Layout>
            <UserDashboard />
          </Layout>
        }
      />
      <Route
        path="/admin"
        element={
          <Layout>
            <AdminDashboard />
          </Layout>
        }
      />
      <Route
        path="/results"
        element={
          <Layout>
            <Results />
          </Layout>
        }
      />
      {/* 404 Catch-All Page */}
      <Route
        path="*"
        element={
          <Layout>
            <NotFound />
          </Layout>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
