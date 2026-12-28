import { ContactErrors } from '../../globals'

export const getContactRules = (errors: ContactErrors) => ({
  email: {
    required: errors.emailRequired,
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: errors.emailInvalid
    }
  },
  message: {
    required: errors.messageRequired,
    minLength: { value: 10, message: errors.messageTooShort },
    maxLength: { value: 5000, message: errors.messageTooLong }
  },
  privacyPolicyAccepted: { required: errors.privacyPolicyRequired }
})
