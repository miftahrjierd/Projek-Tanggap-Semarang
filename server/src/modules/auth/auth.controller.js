import { login } from './auth.service.js'

export const postLogin = (req, res) => {
  const { username, password } = req.body ?? {}
  res.json(login(username, password))
}

export const getMe = (req, res) => {
  res.json({ admin: req.admin })
}
