/**
 * @typedef {Object} FormData
 * @property {string} name
 * @property {string} email
 * @property {string} organization
 * @property {string} website
 * @property {string} timezone
 * @property {string} dateFormat
 * @property {string} profilePicture
 */

/**
 * @typedef {Object} PasswordFormData
 * @property {string} currentPassword
 * @property {string} newPassword
 * @property {string} confirmNewPassword
 */

/**
 * @typedef {Object} ShowPasswords
 * @property {boolean} currentPassword
 * @property {boolean} newPassword
 * @property {boolean} confirmNewPassword
 */

/**
 * @typedef {Object} SiteRole
 * @property {string} id
 * @property {string} siteName
 * @property {string} role
 */

/**
 * @typedef {Object} RoleOption
 * @property {string} id
 * @property {string} name
 */

/**
 * @typedef {Object} TeamMember
 * @property {string} name
 * @property {string} email
 * @property {string} role
 * @property {string} created
 * @property {string} lastLogin
 * @property {string} status
 * @property {string} [profilePicture]
 */

/**
 * @typedef {Object} UseGeneralInfoReturn
 * @property {FormData} formData
 * @property {boolean} isEditing
 * @property {boolean} isLoading
 * @property {React.RefObject} changePasswordRef
 * @property {function} handleEdit
 * @property {function} handleCancel
 * @property {function} handleSave
 * @property {function} handleFieldChange
 * @property {function} handleProfilePictureChange
 * @property {function} handleDeleteProfilePicture
 * @property {function} openChangePasswordModal
 */

/**
 * @typedef {Object} UseChangePasswordReturn
 * @property {PasswordFormData} formData
 * @property {ShowPasswords} showPasswords
 * @property {boolean} isLoading
 * @property {string|null} error
 * @property {function} togglePasswordVisibility
 * @property {function} handleInputChange
 * @property {function} handleSave
 * @property {function} resetForm
 */

/**
 * @typedef {Object} UseTeamManagementReturn
 * @property {React.RefObject} tableRef
 * @property {React.RefObject} changePasswordRef
 * @property {React.RefObject} editPermissionRef
 * @property {TeamMember|null} selectedUser
 * @property {function} setSelectedUser
 * @property {boolean} isEditing
 * @property {function} setIsEditing
 * @property {function} responseFormatter
 * @property {function} handleAddUser
 * @property {function} handleEditUser
 * @property {function} handleChangePassword
 */

/**
 * @typedef {Object} UseEditPermissionReturn
 * @property {string} email
 * @property {SiteRole[]} siteRoles
 * @property {RoleOption[]} roleOptions
 * @property {function} handleRoleChange
 * @property {function} handleEmailChange
 */

/**
 * @typedef {Object} Site
 * @property {string} siteName
 * @property {string} siteKey
 * @property {string} role
 * @property {string} status
 */

/**
 * @typedef {Object} UseMySitesReturn
 * @property {Site[]} sites
 * @property {boolean} isLoading
 * @property {string|null} error
 */

/**
 * @typedef {Object} SSOConfig
 * @property {boolean} enabled
 * @property {string} provider
 * @property {string} domain
 * @property {string} clientId
 * @property {string} clientSecret
 */

/**
 * @typedef {Object} UseSSOReturn
 * @property {SSOConfig} ssoConfig
 * @property {boolean} isEditing
 * @property {boolean} isLoading
 * @property {string|null} error
 * @property {function} handleEdit
 * @property {function} handleCancel
 * @property {function} handleFieldChange
 * @property {function} handleToggleEnabled
 * @property {function} handleSave
 */

/**
 * @typedef {Object} TwoFAStatus
 * @property {boolean} enrolled
 * @property {boolean} required
 */

/**
 * @typedef {Object} UseTwoFactorAuthenticationReturn
 * @property {TwoFAStatus} status
 * @property {string} qrCode
 * @property {string} otpCode
 * @property {boolean} isLoading
 * @property {boolean} isSettingUp
 * @property {string|null} error
 * @property {string} successMessage
 * @property {function} handleStartSetup
 * @property {function} handleOtpChange
 * @property {function} handleRegister
 * @property {function} handleValidate
 * @property {function} handleCancelSetup
 */
