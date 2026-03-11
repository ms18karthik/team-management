import { useState } from "react";
import { dataLoader } from "@unbxd-ui/unbxd-react-components";
import { MOCK_PREFIX } from "phoenix-core/Constants";

dataLoader.addRequestConfig("changePassword", {
  method: "POST",
  url: () => `${MOCK_PREFIX}changePassword`,
});

const useChangePassword = ({ modalRef } = {}) => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    currentPassword: false,
    newPassword: false,
    confirmNewPassword: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    });
    setShowPasswords({
      currentPassword: false,
      newPassword: false,
      confirmNewPassword: false,
    });
    setError(null);
  };

  const handleSave = () => {
    setIsLoading(true);
    setError(null);

    const def = dataLoader.getRequestDef({
      requestId: "changePassword",
      requestBody: formData,
    });

    def.done((response) => {
      const { data = {} } = response;
      setIsLoading(false);
      if (data.success) {
        resetForm();
        if (modalRef && modalRef.current) {
          modalRef.current.hideModal();
        }
      }
    });

    def.catch((err) => {
      console.error("Failed to change password:", err);
      setError("Failed to change password. Please try again.");
      setIsLoading(false);
    });
  };

  return {
    formData,
    showPasswords,
    isLoading,
    error,
    togglePasswordVisibility,
    handleInputChange,
    handleSave,
    resetForm,
  };
};

export default useChangePassword;
