import { Configuration, PlaidApi, PlaidEnvironments } from 'plaid'

// Initialize Plaid client
const configuration = new Configuration({
  basePath: PlaidEnvironments[process.env.PLAID_ENV || 'sandbox'],
  baseOptions: {
    headers: {
      'PLAID-CLIENT-ID': process.env.PLAID_CLIENT_ID,
      'PLAID-SECRET': process.env.PLAID_SECRET,
    },
  },
})

export const plaidClient = new PlaidApi(configuration)

// Mock data for development
export const mockPlaidAccounts = [
  {
    account_id: 'mock_checking_1',
    balances: {
      available: 5234.56,
      current: 5234.56,
      iso_currency_code: 'USD',
      limit: null,
      unofficial_currency_code: null,
    },
    mask: '4321',
    name: 'Chase Checking',
    official_name: 'Chase Total Checking',
    subtype: 'checking',
    type: 'depository',
  },
  {
    account_id: 'mock_savings_1',
    balances: {
      available: 12500.00,
      current: 12500.00,
      iso_currency_code: 'USD',
      limit: null,
      unofficial_currency_code: null,
    },
    mask: '5678',
    name: 'Chase Savings',
    official_name: 'Chase Premier Savings',
    subtype: 'savings',
    type: 'depository',
  },
  {
    account_id: 'mock_credit_1',
    balances: {
      available: 3500,
      current: 1500,
      iso_currency_code: 'USD',
      limit: 5000,
      unofficial_currency_code: null,
    },
    mask: '9876',
    name: 'Chase Sapphire',
    official_name: 'Chase Sapphire Preferred',
    subtype: 'credit card',
    type: 'credit',
  },
]

export const mockPlaidTransactions = [
  {
    account_id: 'mock_checking_1',
    amount: 125.43,
    iso_currency_code: 'USD',
    category: ['Food and Drink', 'Restaurants'],
    date: '2024-01-15',
    name: 'Whole Foods Market',
    merchant_name: 'Whole Foods',
    pending: false,
    transaction_id: 'txn_1',
  },
  {
    account_id: 'mock_checking_1',
    amount: -5000,
    iso_currency_code: 'USD',
    category: ['Transfer', 'Deposit'],
    date: '2024-01-15',
    name: 'Direct Deposit - Employer',
    merchant_name: null,
    pending: false,
    transaction_id: 'txn_2',
  },
  {
    account_id: 'mock_credit_1',
    amount: 65,
    iso_currency_code: 'USD',
    category: ['Transportation', 'Gas'],
    date: '2024-01-14',
    name: 'Shell Gas Station',
    merchant_name: 'Shell',
    pending: false,
    transaction_id: 'txn_3',
  },
  {
    account_id: 'mock_credit_1',
    amount: 15.99,
    iso_currency_code: 'USD',
    category: ['Service', 'Subscription'],
    date: '2024-01-14',
    name: 'Netflix',
    merchant_name: 'Netflix',
    pending: true,
    transaction_id: 'txn_4',
  },
  {
    account_id: 'mock_credit_1',
    amount: 234.56,
    iso_currency_code: 'USD',
    category: ['Shops', 'E-Commerce'],
    date: '2024-01-13',
    name: 'Amazon.com',
    merchant_name: 'Amazon',
    pending: false,
    transaction_id: 'txn_5',
  },
  {
    account_id: 'mock_checking_1',
    amount: 5.75,
    iso_currency_code: 'USD',
    category: ['Food and Drink', 'Coffee'],
    date: '2024-01-13',
    name: 'Starbucks',
    merchant_name: 'Starbucks',
    pending: false,
    transaction_id: 'txn_6',
  },
  {
    account_id: 'mock_savings_1',
    amount: -500,
    iso_currency_code: 'USD',
    category: ['Transfer', 'Account Transfer'],
    date: '2024-01-12',
    name: 'Transfer to Checking',
    merchant_name: null,
    pending: false,
    transaction_id: 'txn_7',
  },
  {
    account_id: 'mock_checking_1',
    amount: 500,
    iso_currency_code: 'USD',
    category: ['Transfer', 'Account Transfer'],
    date: '2024-01-12',
    name: 'Transfer from Savings',
    merchant_name: null,
    pending: false,
    transaction_id: 'txn_8',
  },
]

// Mock function to simulate Plaid Link token creation
export async function createLinkToken(userId: string) {
  // In production, this would call the actual Plaid API
  if (process.env.NODE_ENV === 'development') {
    return {
      link_token: 'link-development-mock-token-' + Date.now(),
      expiration: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 minutes
    }
  }

  // Production Plaid Link token creation would go here
  const request = {
    user: { client_user_id: userId },
    client_name: 'PFM Dashboard',
    products: ['transactions'],
    country_codes: ['US'],
    language: 'en',
  }

  // const response = await plaidClient.linkTokenCreate(request)
  // return response.data
  
  // For now, return mock data
  return {
    link_token: 'link-production-mock-token-' + Date.now(),
    expiration: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
  }
}

// Mock function to exchange public token
export async function exchangePublicToken(publicToken: string) {
  // In production, this would exchange the public token for an access token
  if (process.env.NODE_ENV === 'development') {
    return {
      access_token: 'access-development-mock-token-' + Date.now(),
      item_id: 'item-mock-' + Date.now(),
    }
  }

  // Production token exchange would go here
  // const response = await plaidClient.itemPublicTokenExchange({ public_token: publicToken })
  // return response.data
  
  return {
    access_token: 'access-production-mock-token-' + Date.now(),
    item_id: 'item-mock-' + Date.now(),
  }
}
