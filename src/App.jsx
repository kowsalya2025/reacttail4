import React, { useState } from "react";
import ConfirmDialog from "./components/ConfirmDialog";

export default function App() {
  const [dialogVisible, setDialogVisible] = useState(false);
  const [actionMessage, setActionMessage] = useState("");

  const handleDelete = () => {
    setDialogVisible(true);
  };

  const handleConfirm = () => {
    setDialogVisible(false);
    setActionMessage("✅ Action confirmed!");
  };

  const handleCancel = () => {
    setDialogVisible(false);
    setActionMessage("❌ Action canceled.");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-black space-y-6 p-4">
      <h1 className="text-3xl font-bold">Mini Project 3: Confirmation Dialog</h1>
      <p>Click the button below to trigger a confirmation dialog.</p>

      <button
        onClick={handleDelete}
        className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Delete Item
      </button>

      {actionMessage && <p className="text-lg font-semibold">{actionMessage}</p>}

      <ConfirmDialog
        visible={dialogVisible}
        title="Confirm Action"
        message="Are you sure you want to delete this item?"
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </div>
  );
}

