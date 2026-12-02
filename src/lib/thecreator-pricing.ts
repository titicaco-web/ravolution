/** TheCreator offers payable online (SEK excl. VAT); IDs match the payment catalogue lookup keys. */
export const THECREATOR_OFFERS = {
  discovery: { name: "TheCreator Discovery sprint", priceId: "thecreator_discovery_once", amount: 39000, recurring: false },
  pro: { name: "TheCreator Pro", priceId: "thecreator_pro_monthly", amount: 14900, recurring: true },
} as const;

export type TheCreatorOfferId = keyof typeof THECREATOR_OFFERS;

/** Model card index on the TheCreator page → offer (the partnership card is by agreement). */
export const OFFER_BY_MODEL_INDEX: readonly (TheCreatorOfferId | null)[] = ["discovery", "pro", null];
