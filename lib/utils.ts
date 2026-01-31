/**
 * Utility functions for the Tropical Web application
 */

/**
 * Safely get an item from localStorage
 * @param key - The localStorage key
 * @param defaultValue - Default value if key doesn't exist or error occurs
 * @returns The stored value or default value
 */
export function getLocalStorageItem<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') {
    return defaultValue
  }

  try {
    const item = localStorage.getItem(key)
    if (item === null) {
      return defaultValue
    }
    return JSON.parse(item) as T
  } catch (error) {
    console.warn(`Failed to get localStorage item "${key}":`, error)
    return defaultValue
  }
}

/**
 * Safely set an item in localStorage
 * @param key - The localStorage key
 * @param value - The value to store
 * @returns true if successful, false otherwise
 */
export function setLocalStorageItem<T>(key: string, value: T): boolean {
  if (typeof window === 'undefined') {
    return false
  }

  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (error) {
    console.warn(`Failed to set localStorage item "${key}":`, error)
    return false
  }
}

/**
 * Format a price as currency
 * @param price - The price to format
 * @param currency - The currency code (default: 'USD')
 * @returns Formatted price string
 */
export function formatPrice(price: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(price)
}

/**
 * Validate email format
 * @param email - Email address to validate
 * @returns true if valid, false otherwise
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate phone number (US format)
 * @param phone - Phone number to validate
 * @returns true if valid, false otherwise
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[\d\s\-\(\)]+$/
  const digitsOnly = phone.replace(/\D/g, '')
  return phoneRegex.test(phone) && digitsOnly.length === 10
}

/**
 * Validate credit card number (Luhn algorithm)
 * @param cardNumber - Card number to validate (digits only)
 * @returns true if valid, false otherwise
 */
export function isValidCardNumber(cardNumber: string): boolean {
  const digitsOnly = cardNumber.replace(/\D/g, '')
  if (digitsOnly.length < 13 || digitsOnly.length > 19) {
    return false
  }

  let sum = 0
  let isEven = false

  for (let i = digitsOnly.length - 1; i >= 0; i--) {
    let digit = parseInt(digitsOnly[i], 10)

    if (isEven) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }

    sum += digit
    isEven = !isEven
  }

  return sum % 10 === 0
}

/**
 * Validate CVV (3 or 4 digits)
 * @param cvv - CVV to validate
 * @returns true if valid, false otherwise
 */
export function isValidCVV(cvv: string): boolean {
  const cvvRegex = /^\d{3,4}$/
  return cvvRegex.test(cvv)
}

/**
 * Validate expiry date (MM/YY format)
 * @param expiryDate - Expiry date to validate
 * @returns true if valid and not expired, false otherwise
 */
export function isValidExpiryDate(expiryDate: string): boolean {
  const expiryRegex = /^(\d{2})\/(\d{2})$/
  const match = expiryDate.match(expiryRegex)
  
  if (!match) {
    return false
  }

  const month = parseInt(match[1], 10)
  const year = parseInt(match[2], 10)

  if (month < 1 || month > 12) {
    return false
  }

  const now = new Date()
  const currentYear = now.getFullYear() % 100
  const currentMonth = now.getMonth() + 1

  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return false
  }

  return true
}

/**
 * Debounce function to limit how often a function can be called
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      func(...args)
    }

    if (timeout) {
      clearTimeout(timeout)
    }
    timeout = setTimeout(later, wait)
  }
}
