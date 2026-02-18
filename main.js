import { createClient } from '@supabase/supabase-js'

// Create a single supabase client for interacting with your database
const supabase = createClient('https://rvwxaglgsiptrldzxwdz.supabase.co', 'sb_publishable_G0GzJrmrYNbHhMY_9AkoHQ_aN9sGsS6')

const { data: { user } } = await supabase.auth.getUser()

if (!user) {
  window.location.href = "login.html"
}

// Display email on home page
document.querySelector("#email").textContent = user.email

// Event listener to logout button
document.querySelector("#logoutButton").addEventListener('click', async function () {
  const { error } = await supabase.auth.signOut()

  if (error) {
    console.log(error)
  }

  // Redirect to login on sign out
  window.location.href = "login.html"
})