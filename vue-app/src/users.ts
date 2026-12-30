import usersData from './users.json'

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  avatar: string
  birthdate: string
  registeredAt: string
}

export default usersData as User[]
