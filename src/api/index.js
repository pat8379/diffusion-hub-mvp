import { API_URL } from "@config";

export const POST_LOGIN = `${API_URL}/users/login`;
export const POST_SIGN_UP = `${API_URL}/users/signup`;
export const POST_VERIFY_EMAIL = `${API_URL}/users/verification`;
export const POST_RESEND_VERIFICATION = `${API_URL}/users/resend_verification`;
export const POST_FORGOT_PASSWORD = `${API_URL}/users/forgot_password`;
export const POST_RESET_PASSWORD = `${API_URL}/users/reset_password`;