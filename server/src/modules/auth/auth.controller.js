import { clearSessionCookie, setSessionCookie } from '../../utils/cookies.js'
import {
  addAdmin,
  changePassword,
  listAllAdmins,
  login,
  logoutToken,
  removeAdmin,
} from './auth.service.js'

export const postLogin = (req, res) => {
  const { username, password } = req.body ?? {}
  const { token, maxAge, admin } = login(username, password)
  setSessionCookie(res, token, maxAge)
  res.json({ admin })
}

export const postLogout = (req, res) => {
  logoutToken(req.authToken)
  clearSessionCookie(res)
  res.json({ ok: true })
}

export const postChangePassword = (req, res) => {
  const { currentPassword, newPassword } = req.body ?? {}
  res.json(changePassword(req.admin.id, currentPassword, newPassword))
}

export const getMe = (req, res) => {
  res.json({ admin: req.admin })
}

export const getAdmins = (req, res) => {
  res.json(listAllAdmins())
}

export const postAdmin = (req, res) => {
  res.status(201).json(addAdmin(req.admin.id, req.body))
}

export const deleteAdmin = (req, res) => {
  res.json(removeAdmin(req.admin.id, req.params.id))
}
