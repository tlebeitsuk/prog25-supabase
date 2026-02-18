import { createClient } from '@supabase/supabase-js'

// Create a single supabase client for interacting with your database
const supabase = createClient('https://rvwxaglgsiptrldzxwdz.supabase.co', 'sb_publishable_G0GzJrmrYNbHhMY_9AkoHQ_aN9sGsS6')

document.querySelector("#login").addEventListener('submit', async function (event) {
  event.preventDefault();

  const email = document.querySelector("#email").value
  const password = document.querySelector("#password").value

  // Check password length
  if (password.length < 6) {
    alert("Password must be at least 6 characters long");
    return
  }

  // Create new user in Supabase
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  })

  // If Supabase returns error
  if (error) {
    console.log(error)
    return
  }

  // If Supabase created a new user
  if (data) {
    console.log(data)

    // Redirect to login page
    window.location.href = "index.html"
  }
})