import { useState, useRef, useEffect } from "react";
import { dataLoader } from "@unbxd-ui/unbxd-react-components";
import { MOCK_PREFIX, AUTH_PREFIX } from "phoenix-core/Constants";

dataLoader.addRequestConfig("getUserData", {
  method: "GET",
  url: () => `${AUTH_PREFIX}api/v2/sites/user/profile`,
});

dataLoader.addRequestConfig("updateUserData", {
  method: "POST",
  url: () => `${MOCK_PREFIX}profileData`,
});

const useGeneralInfo = () => {
  const changePasswordRef = useRef();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    website: "",
    timezone: "",
    dateFormat: "",
    profilePicture: "",
  });

  useEffect(() => {
    setIsLoading(true);
    const def = dataLoader.getRequestDef({
      requestId: "getUserData",
    });

    def.done((response) => {
      const { data = {} } = response;
      setFormData(data);
      setIsLoading(false);
    });

    def.catch((error) => {
      console.error("Failed to fetch user data:", error);
      setIsLoading(false);
    });
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = () => {
    const def = dataLoader.getRequestDef({
      requestId: "updateUserData",
      requestBody: formData,
    });

    def.done(() => {
      setIsEditing(false);
    });

    def.catch((error) => {
      console.error("Failed to save user data:", error);
    });
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, profilePicture: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteProfilePicture = () => {
    setFormData((prev) => ({ ...prev, profilePicture: "" }));
  };

  const openChangePasswordModal = () => {
    if (changePasswordRef.current) {
      changePasswordRef.current.showModal();
    }
  };

  return {
    formData,
    isEditing,
    isLoading,
    changePasswordRef,
    handleEdit,
    handleCancel,
    handleSave,
    handleFieldChange,
    handleProfilePictureChange,
    handleDeleteProfilePicture,
    openChangePasswordModal,
  };
};

export default useGeneralInfo;
