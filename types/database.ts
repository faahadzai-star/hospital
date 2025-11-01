export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          name: string
          email: string
          medical_history: string | null
          created_at: string
        }
        Insert: {
          id: string
          name: string
          email: string
          medical_history?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          medical_history?: string | null
          created_at?: string
        }
      }
      hospitals: {
        Row: {
          id: number
          name: string
          address: string
          lat: number
          lng: number
          description: string | null
          created_at: string
        }
        Insert: {
          id?: number
          name: string
          address: string
          lat: number
          lng: number
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: number
          name?: string
          address?: string
          lat?: number
          lng?: number
          description?: string | null
          created_at?: string
        }
      }
      doctors: {
        Row: {
          id: number
          name: string
          specialization: string
          hospital_id: number
          availability: Json
          rating: number
          created_at: string
        }
        Insert: {
          id?: number
          name: string
          specialization: string
          hospital_id: number
          availability: Json
          rating?: number
          created_at?: string
        }
        Update: {
          id?: number
          name?: string
          specialization?: string
          hospital_id?: number
          availability?: Json
          rating?: number
          created_at?: string
        }
      }
      appointments: {
        Row: {
          id: number
          user_id: string
          doctor_id: number
          hospital_id: number
          date: string
          status: string
          symptoms: string | null
          created_at: string
        }
        Insert: {
          id?: number
          user_id: string
          doctor_id: number
          hospital_id: number
          date: string
          status?: string
          symptoms?: string | null
          created_at?: string
        }
        Update: {
          id?: number
          user_id?: string
          doctor_id?: number
          hospital_id?: number
          date?: string
          status?: string
          symptoms?: string | null
          created_at?: string
        }
      }
    }
  }
}
