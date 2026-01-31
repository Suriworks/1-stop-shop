// Email service using Interserver.net hosting
// Uses PHP endpoint at /api/contact.php on your server

export interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

export async function sendContactEmail(data: ContactFormData): Promise<{ success: boolean; error?: string }> {
  try {
    // Determine the API endpoint URL
    // In production, this will be your domain: https://yoursite.com/api/contact.php
    // In development, you might need to adjust this URL
    const apiUrl = 
      typeof window !== 'undefined' 
        ? `${window.location.origin}/api/contact.php`
        : '/api/contact.php'

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    const result = await response.json()

    if (!response.ok) {
      return {
        success: false,
        error: result.error || 'Failed to send email. Please try again later.',
      }
    }

    return result
  } catch (error) {
    console.error('Error sending email:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred. Please check your internet connection.',
    }
  }
}

// Alternative: Using a backend API endpoint
// If you prefer to use a backend service (like Resend, SendGrid, etc.)
export async function sendContactEmailViaAPI(data: ContactFormData): Promise<{ success: boolean; error?: string }> {
  try {
    // This would call your API route: /api/contact
    // You'd need to create app/api/contact/route.ts for this to work
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error('Failed to send email')
    }

    return { success: true }
  } catch (error) {
    console.error('Error sending email:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred',
    }
    }
}
