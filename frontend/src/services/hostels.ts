import api from "./api";

export interface Hostel {
  id: string;
  name: string;
  address: string;
  total_rooms: number;
  occupied_rooms: number;
  manager_name: string;
  status: "active" | "inactive";
  created_at: string;
}

export interface Room {
  id: string;
  hostel_id: string;
  room_number: string;
  floor: number;
  capacity: number;
  occupied: number;
  type: "single" | "double" | "dormitory";
  status: "available" | "full" | "maintenance";
  price_per_bed: number;
}

export interface Bed {
  id: string;
  room_id: string;
  bed_number: string;
  status: "available" | "occupied" | "reserved";
  occupant_name?: string;
}

export interface PaginatedResponse<T> {
  results: T[];
  count: number;
  next: string | null;
  previous: string | null;
}

export const hostelService = {
  list: (params?: Record<string, string | number>) =>
    api.get<PaginatedResponse<Hostel>>("/hostels", { params }),

  get: (id: string) => api.get<Hostel>(`/hostels/${id}`),

  create: (data: Partial<Hostel>) => api.post<Hostel>("/hostels", data),

  update: (id: string, data: Partial<Hostel>) =>
    api.put<Hostel>(`/hostels/${id}`, data),

  delete: (id: string) => api.delete(`/hostels/${id}`),

  // Rooms
  listRooms: (hostelId?: string, params?: Record<string, string | number>) =>
    api.get<PaginatedResponse<Room>>("/rooms", {
      params: { hostel_id: hostelId, ...params },
    }),

  getRoom: (id: string) => api.get<Room>(`/rooms/${id}`),

  createRoom: (data: Partial<Room>) => api.post<Room>("/rooms", data),

  updateRoom: (id: string, data: Partial<Room>) =>
    api.put<Room>(`/rooms/${id}`, data),

  deleteRoom: (id: string) => api.delete(`/rooms/${id}`),

  // Beds
  listBeds: (roomId: string) =>
    api.get<PaginatedResponse<Bed>>(`/rooms/${roomId}/beds`),
};
