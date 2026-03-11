import React from "react";
import "../styles/profile.scss";
import InputWrapper from "phoenix-common/InputWrapper";
import { Button, ButtonAppearance, Modal } from "@unbxd-ui/unbxd-react-components";
import PageTitleComponent from "phoenix-common/PageTitleComponent";
import useGeneralInfo from "../hooks/useGeneralInfo";
import ChangePassword from "./ChangePassword";

const GeneralInfo = () => {
  const {
    formData,
    isEditing,
    changePasswordRef,
    handleEdit,
    handleCancel,
    handleSave,
    handleFieldChange,
    handleProfilePictureChange,
    handleDeleteProfilePicture,
    openChangePasswordModal,
  } = useGeneralInfo();

  return (
    <>
      <div className="profile-section-header">
        <PageTitleComponent
          heading={"General Information"}
          subHeading={"Lorem ipsum dolor sit amet, consectetur adipiscing elit"}
        />
        {!isEditing && (
          <Button appearance={ButtonAppearance.SECONDARY} onClick={handleEdit}>
            Edit
          </Button>
        )}
        {isEditing && (
          <div className="profile-form-actions">
            <Button appearance={ButtonAppearance.SECONDARY} onClick={handleCancel}>
              Cancel
            </Button>
            <Button appearance={ButtonAppearance.PRIMARY} onClick={handleSave}>
              Save
            </Button>
          </div>
        )}
      </div>
      <div className="profile-card">
        <section className="profile-section">
          <div className="profile-form-vertical">
            <div className="profile-picture-row profile-picture-row-flex">
              <div className="profile-picture-wrapper">
                <img
                  src={
                    formData.profilePicture ||
                    "https://static.vecteezy.com/system/resources/previews/030/504/836/large_2x/avatar-account-flat-isolated-on-transparent-background-for-graphic-and-web-design-default-social-media-profile-photo-symbol-profile-and-people-silhouette-user-icon-vector.jpg"
                  }
                  alt="Profile"
                  className="profile-picture-img"
                />
              </div>
              <div className="profile-picture-actions">
                <label className={`upload-btn ${!isEditing ? "disable-upload" : ""}`}>
                  Upload new picture
                  <input
                    type="file"
                    className="upload-input"
                    disabled={!isEditing}
                    accept="image/*"
                    onChange={handleProfilePictureChange}
                  />
                </label>
                <span
                  onClick={handleDeleteProfilePicture}
                  className={`delete-picture-btn ${!isEditing ? "disable-text" : ""}`}
                >
                  Delete picture
                </span>
              </div>
            </div>
            <form
              className="profile-fields-vertical"
              onSubmit={(e) => {
                e.preventDefault();
                handleSave();
              }}
            >
              <div className="profile-form-group">
                <div className="profile-form-row">
                  <label>Full name</label>
                  <InputWrapper
                    type="text"
                    className="profile-input-field"
                    value={formData.name}
                    appearance="block"
                    disabled={!isEditing}
                    onChange={(e) => handleFieldChange("name", e)}
                  />
                </div>
                <div className="profile-form-row">
                  <label>Work Email</label>
                  <InputWrapper
                    type="email"
                    className="profile-input-field"
                    value={formData.email}
                    appearance="block"
                    disabled={!isEditing}
                    onChange={(e) => handleFieldChange("email", e)}
                  />
                </div>
              </div>
              <div className="profile-form-group">
                <div className="profile-form-row">
                  <label>Organization name</label>
                  <InputWrapper
                    type="text"
                    className="profile-input-field"
                    value={formData.organization}
                    appearance="block"
                    disabled={!isEditing}
                    onChange={(e) => handleFieldChange("organization", e)}
                  />
                </div>
                <div className="profile-form-row profile-form-row-flex">
                  <div className="profile-date-format">
                    <label>Date and Time Format</label>
                    <InputWrapper
                      type="text"
                      className="profile-input-field"
                      value={formData.dateFormat}
                      appearance="block"
                      disabled={!isEditing}
                      onChange={(e) => handleFieldChange("dateFormat", e)}
                    />
                  </div>
                  <div className="profile-timezone">
                    <label>Timezone</label>
                    <InputWrapper
                      type="text"
                      className="profile-input-field"
                      value={formData.timezone}
                      appearance="block"
                      disabled={!isEditing}
                      onChange={(e) => handleFieldChange("timezone", e)}
                    />
                  </div>
                </div>
              </div>
            </form>
          </div>
          <span
            className={`change-password-text ${!isEditing ? "disable-text" : ""}`}
            onClick={openChangePasswordModal}
          >
            Change password
          </span>
          <Modal
            title="Change password"
            ref={changePasswordRef}
            showClose={true}
            className="change-password-modal"
          >
            <ChangePassword modalRef={changePasswordRef} />
          </Modal>
        </section>
      </div>
    </>
  );
};

export default GeneralInfo;
