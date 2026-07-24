/**
 * Google Form destination for portfolio contact messages.
 *
 * Create this form while signed in as francishiworth@gmail.com, then paste
 * the formResponse URL and entry IDs below.
 *
 * Setup (once):
 * 1. https://forms.google.com → Blank form → title: "Portfolio contact"
 * 2. Add 4 Short answer / Paragraph questions, in order:
 *    - Name
 *    - Email
 *    - Subject
 *    - Message
 * 3. Responses → ⋮ → Get email notifications for new responses
 * 4. Send → Link → copy the URL (ends with /viewform)
 * 5. Open that URL, View Page Source, search for `entry.` —
 *    map each question to its entry.XXXXXXXXX id
 * 6. Replace /viewform with /formResponse in actionUrl
 * 7. Paste actionUrl + entry ids here, then rebuild
 */
export const googleForm = {
  actionUrl:
    'https://docs.google.com/forms/u/0/d/e/1FAIpQLSd7H4yNMkR3wWX0EcEDB8S5a_jg5rwiaNIaWikkFkPFRn0W3g/formResponse',

  entries: {
    name: 'entry.882267054',
    email: 'entry.1154445023',
    subject: 'entry.1885406207',
    message: 'entry.761414142',
  },
}

export function isGoogleFormConfigured() {
  return (
    googleForm.actionUrl.includes('/formResponse') &&
    !Object.values(googleForm.entries).some((id) =>
      id.includes('000000000')
    )
  )
}