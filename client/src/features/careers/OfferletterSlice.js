import { apiSlice } from "../../app/api/apiSlice";

const offerLetterApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    generateOfferLetter: builder.mutation({
      async queryFn(arg, _queryApi, _extraOptions, baseQuery) {
        const result = await baseQuery({
          url: "/offer-letter/generate",
          method: "POST",
          body: arg,
          responseHandler: (response) => response.blob(),
        });

        if (result.error) {
          return { error: result.error };
        }

        return { data: result.data };
      },
    }),
  }),
});

export const { useGenerateOfferLetterMutation } = offerLetterApiSlice;