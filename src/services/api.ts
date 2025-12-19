import { env } from '../config/env'

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  firstName: string
  lastName: string
  email: string
  password: string
  age?: number
  height?: number
  weight?: number
}

export interface AuthResponse {
  token: string

  id: string
  email: string
  name: string
  lastName: string
}

export interface PhysicalDetailsRequest {
  userId: string
  age?: number
  height?: number
  weight?: number
  gender?: string
}

export interface Expert {
  _id: string
  expertId: string
  name: string
  specialty: string
  description: string
  isAI: boolean
  imageUrl: string
}

class ApiService {
  private baseUrl = env.apiBaseUrl

  private handleUnauthorized() {
    // Clear authentication data
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    // Reload the page to redirect to login
    window.location.reload()
  }

  private async handleResponse(response: Response) {
    // Check for 403 Forbidden status
    if (response.status === 403) {
      this.handleUnauthorized()
      throw new Error('Access forbidden - redirecting to login')
    }
    return response
  }

  async getExperts(token: string): Promise<Expert[]> {
    const response = await fetch(`${this.baseUrl}/experts?raw=1`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        "ngrok-skip-browser-warning": "true"
      }
    })

    await this.handleResponse(response)

    if (!response.ok) {
      throw new Error('Failed to fetch experts')
    }

    const result = await response.json()
    return result.data
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await fetch(`${this.baseUrl}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    await this.handleResponse(response)

    if (!response.ok) {
      throw new Error('Login failed')
    }

    return response.json()
  }

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await fetch(`${this.baseUrl}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    await this.handleResponse(response)

    if (!response.ok) {
      throw new Error('Registration failed')
    }

    return response.json()
  }

  async submitPhysicalDetails(data: PhysicalDetailsRequest): Promise<void> {
    const token = localStorage.getItem('token')

    const response = await fetch(`${this.baseUrl}/physical-details`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
      },
      body: JSON.stringify(data),
    })

    await this.handleResponse(response)

    if (!response.ok) {
      throw new Error('Failed to submit physical details')
    }
  }
}

export const apiService = new ApiService()