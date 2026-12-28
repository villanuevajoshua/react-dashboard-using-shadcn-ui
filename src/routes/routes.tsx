import React from "react";
import { Route, Routes } from "react-router-dom";
import AdminLayout from "@/components/layouts/admin/main";
import Students from "@/pages/admin/students";
import Dashboard from "@/pages/admin/dashboard";
import NotFound from "@/pages/system/not-found";
import SettingsMain from "@/pages/admin/settings/settings-main";
import UserRegisterForm from "@/pages/auth/register-form";
import UserLoginForm from "@/pages/auth/login-form";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<UserLoginForm />} />
      <Route path="/register" element={<UserRegisterForm />} />
      <Route
        path="/"
        element={
          <AdminLayout />
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="settings" element={<SettingsMain />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
