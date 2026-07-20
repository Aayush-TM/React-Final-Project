import { z } from 'zod'

export const orderSchema = z.object({
  companyName: z
    .string()
    .min(2, 'Company name must be at least 2 characters'),

  contactPerson: z
    .string()
    .min(2, 'Contact person is required'),

  email: z
    .email('Please enter a valid email address'),

  phone: z
    .string()
    .min(7, 'Phone number is too short'),

  category: z
    .enum(
      ['Spirits', 'Wine', 'Beer', 'Non-Alcoholic', 'Cocktail Mixers'],
      {
        errorMap: () => ({ message: 'Please select a category' }),
      }
    ),

  quantity: z
    .number()
    .min(1, 'Minimum quantity is 1')
    .max(10000, 'Quantity is too large'),

  deliveryDate: z
    .string()
    .min(1, 'Delivery date is required'),

  specialRequirements: z
    .string()
    .max(500, 'Maximum 500 characters')
    .optional(),
})