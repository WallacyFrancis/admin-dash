import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { columns } from "./columns"
import { User } from "./schema"

// Mock data - 18 users for pagination (2 pages with 10 per page)
const users: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Admin",
    status: "Active",
    lastLogin: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "User",
    status: "Active",
    lastLogin: "2024-01-14T15:45:00Z",
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    role: "Guest",
    status: "Inactive",
    lastLogin: "2024-01-10T09:20:00Z",
  },
  {
    id: "4",
    name: "Alice Williams",
    email: "alice.williams@example.com",
    role: "User",
    status: "Active",
    lastLogin: "2024-01-15T08:15:00Z",
  },
  {
    id: "5",
    name: "Charlie Brown",
    email: "charlie.brown@example.com",
    role: "Admin",
    status: "Active",
    lastLogin: "2024-01-15T11:00:00Z",
  },
  {
    id: "6",
    name: "Diana Prince",
    email: "diana.prince@example.com",
    role: "User",
    status: "Active",
    lastLogin: "2024-01-13T14:30:00Z",
  },
  {
    id: "7",
    name: "Edward Norton",
    email: "edward.norton@example.com",
    role: "Guest",
    status: "Inactive",
    lastLogin: "2024-01-08T16:45:00Z",
  },
  {
    id: "8",
    name: "Fiona Apple",
    email: "fiona.apple@example.com",
    role: "User",
    status: "Active",
    lastLogin: "2024-01-15T09:30:00Z",
  },
  {
    id: "9",
    name: "George Lucas",
    email: "george.lucas@example.com",
    role: "Admin",
    status: "Active",
    lastLogin: "2024-01-15T12:00:00Z",
  },
  {
    id: "10",
    name: "Hannah Montana",
    email: "hannah.montana@example.com",
    role: "User",
    status: "Active",
    lastLogin: "2024-01-14T10:20:00Z",
  },
  {
    id: "11",
    name: "Isaac Newton",
    email: "isaac.newton@example.com",
    role: "Guest",
    status: "Inactive",
    lastLogin: "2024-01-05T11:15:00Z",
  },
  {
    id: "12",
    name: "Julia Roberts",
    email: "julia.roberts@example.com",
    role: "User",
    status: "Active",
    lastLogin: "2024-01-15T07:45:00Z",
  },
  {
    id: "13",
    name: "Kevin Spacey",
    email: "kevin.spacey@example.com",
    role: "Admin",
    status: "Active",
    lastLogin: "2024-01-15T13:30:00Z",
  },
  {
    id: "14",
    name: "Linda Hamilton",
    email: "linda.hamilton@example.com",
    role: "User",
    status: "Active",
    lastLogin: "2024-01-12T15:00:00Z",
  },
  {
    id: "15",
    name: "Michael Jordan",
    email: "michael.jordan@example.com",
    role: "Guest",
    status: "Inactive",
    lastLogin: "2024-01-03T09:30:00Z",
  },
  {
    id: "16",
    name: "Nancy Drew",
    email: "nancy.drew@example.com",
    role: "User",
    status: "Active",
    lastLogin: "2024-01-15T06:20:00Z",
  },
  {
    id: "17",
    name: "Oscar Wilde",
    email: "oscar.wilde@example.com",
    role: "Admin",
    status: "Active",
    lastLogin: "2024-01-15T14:15:00Z",
  },
  {
    id: "18",
    name: "Penelope Cruz",
    email: "penelope.cruz@example.com",
    role: "User",
    status: "Active",
    lastLogin: "2024-01-11T12:45:00Z",
  },
]

export default function UsersPage() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground">
            Manage your users and their permissions.
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>
      <DataTable columns={columns} data={users} filterKey="email" filterPlaceholder="Filter emails..." />
    </div>
  )
}
