import { z } from 'zod';

/**
 * Simplified UCP Schema based on Google Merchant specifications.
 */
export const UCP_CartPayloadSchema = z.object({
  action: z.literal('ADD_TO_CART'),
  items: z.array(z.object({
    productId: z.string(),
    quantity: z.number().min(1),
    price: z.number().optional(),
    currency: z.string().default('CAD'),
  })),
  sessionToken: z.string(),
});

export const UCP_CheckoutIntentSchema = z.object({
  action: z.literal('CHECKOUT'),
  cartId: z.string(),
  customerEmail: z.string().email().optional(),
  shippingAddress: z.object({
    country: z.string(),
    postalCode: z.string(),
  }).optional(),
});

export type UCP_CartPayload = z.infer<typeof UCP_CartPayloadSchema>;
export type UCP_CheckoutIntent = z.infer<typeof UCP_CheckoutIntentSchema>;
