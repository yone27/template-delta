import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getEnv } from "../../../helpers";
import { RateBCVEntities } from "../../../Entities/Commons/RateBCVEntities";
const { VITE_API_URL } = getEnv();

interface ApiResponse {
  data: RateBCVEntities[];
}

export const rateBCVRTK = createApi({
  reducerPath: "rateBCVRTK",
  baseQuery: fetchBaseQuery({
    baseUrl: VITE_API_URL,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    }
  }),
  endpoints: (builder) => ({
    getRateCurrenciesBCV: builder.query<RateBCVEntities[], void>({
      query: () => `/common-features/currencies-bcv/${new Date()}`,
      transformResponse: (response: ApiResponse) => response.data
    })
  })
});

export const { useGetRateCurrenciesBCVQuery } = rateBCVRTK;
