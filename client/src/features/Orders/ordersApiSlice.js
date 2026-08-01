import { apiSlice } from "../../app/api/apiSlice";

export const ordersApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getOrders: builder.query({
            query: () => ({
                url: "/orders",
                method: "GET",
            }),
            providesTags: ["Orders"],
        }),

        buyOrder: builder.mutation({
            query: (body) => ({
                url: "/orders/buy",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Orders"],
        }),

        shortOrder: builder.mutation({
            query: (body) => ({
                url: "/orders/short",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Orders"],
        }),

        sellOrder: builder.mutation({
            query: (body) => ({
                url: "/orders/sell",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Orders"],
        }),

        coverOrder: builder.mutation({
            query: (body) => ({
                url: "/orders/cover",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Orders"],
        }),

        modifyOrder: builder.mutation({
            query: ({ id, ...body}) => ({
                url: `/orders/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Orders"],
        }),

        cancelOrder: builder.mutation({
            query: (id) => ({
                url: `/orders/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Orders"],
        }),
    }),
});

export const {
  useGetOrdersQuery,
  useBuyOrderMutation,
  useShortOrderMutation,
  useSellOrderMutation,
  useCoverOrderMutation,
  useModifyOrderMutation,
  useCancelOrderMutation,
} = ordersApiSlice;

