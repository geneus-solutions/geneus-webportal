import { apiSlice } from "../../app/api/apiSlice";

const internshipCertificateApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    generateInternshipCertificate: builder.mutation({
      async queryFn(arg, _queryApi, _extraOptions, baseQuery) {
        const result = await baseQuery({
          url: "/internship-certificate/generate",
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

export const {
  useGenerateInternshipCertificateMutation,
} = internshipCertificateApiSlice;