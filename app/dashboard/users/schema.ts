export type User = {
  id: string
  name: string
  email: string
  role: "Admin" | "User" | "Guest"
  status: "Active" | "Inactive"
  lastLogin: string // ISO date string
}
