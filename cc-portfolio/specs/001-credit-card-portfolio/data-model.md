# Data Model: Credit Card Portfolio Manager

This document defines the client-side state schema and persistence format for the application.

## Client-Side State Schema

The application state consists of an array of `CreditCard` objects and active UI filters.

### Entity: `CreditCard`

| Attribute | Type | Description | Validation Rules |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Unique identifier (generated via `crypto.randomUUID()` or timestamp) | Non-empty, unique |
| `name` | `string` | Custom label or bank name for the card | 1 - 50 characters, trimmed, non-empty |
| `limit` | `number` | The credit limit of the card | Integer, positive value, minimum `0` |
| `network` | `string` | Payment processing network | One of: `visa`, `mastercard`, `amex`, `discover` |
| `theme` | `string` | Visual background theme preset | One of: `gold`, `sapphire`, `emerald`, `ruby`, `charcoal` |

## Local Storage Persistence Schema

Cards are serialized and persisted in the browser's `localStorage` as a JSON string under the key `cc_portfolio_cards`.

### Serialization Example
```json
[
  {
    "id": "893c52a8-127b-402a-9ef8-ea819fbc410b",
    "name": "Chase Sapphire Preferred",
    "limit": 12500,
    "network": "visa",
    "theme": "sapphire"
  },
  {
    "id": "e2f7b8d1-72bb-4c28-98e3-512a9de28a1c",
    "name": "Amex Gold Card",
    "limit": 20000,
    "network": "amex",
    "theme": "gold"
  }
]
```

## State Transitions

### `loadPortfolio()`
- Loads raw JSON from `localStorage.getItem('cc_portfolio_cards')`.
- If missing or invalid, initializes to `[]`.
- Computes aggregated statistics: `totalCreditLimit`.

### `addCard(cardData)`
- Validates properties.
- Appends new `CreditCard` to state array.
- Saves updated array to `localStorage`.
- Triggers UI redraw.

### `deleteCard(cardId)`
- Filters out card matching `cardId`.
- Saves updated array to `localStorage`.
- Triggers UI redraw.
