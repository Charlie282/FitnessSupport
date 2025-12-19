import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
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
}

export interface PhysicalDetailsRequest {
  userId: string
  age?: number
  height?: number
  weight?: number
  gender?: string
}

export interface AuthResponse {
  token: string

  id: string
  email: string
  name: string


}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: env.apiBaseUrl,
  }),
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    register: builder.mutation<AuthResponse, RegisterRequest>({
      query: (userData) => ({
        url: '/register',
        method: 'POST',
        body: userData,
      }),
    }),
    submitPhysicalDetails: builder.mutation<void, PhysicalDetailsRequest>({
      query: (physicalData) => ({
        url: '/physical-details',
        method: 'POST',
        body: physicalData,
      }),
    }),
  }),
})

export const { useLoginMutation, useRegisterMutation, useSubmitPhysicalDetailsMutation } = authApi