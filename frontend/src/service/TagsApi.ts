import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { VITE_API_URL } from '../config/envs'

export interface Tag {
  name: string
}

export const tagsApi = createApi({
  reducerPath: 'tagsApi',
  baseQuery: fetchBaseQuery({ baseUrl: `${VITE_API_URL}/api/` }),
  tagTypes: ['Tags'],
  endpoints: (builder) => ({
    getTags: builder.query<Tag[], void>({
      query: () => 'tags',
      providesTags: ['Tags'],
    }),
  }),
})

export const { useGetTagsQuery } = tagsApi
