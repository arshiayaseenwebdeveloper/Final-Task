
const supabaseUrl = 'https://qptemybsoibwzeirgbdx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFwdGVteWJzb2lid3plaXJnYmR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5NTc0MzAsImV4cCI6MjA3ODUzMzQzMH0.O23O3bqCK8l0PpIY_KR9inLY3LVRxDIa3IBf6fq755Q'
const client = supabase.createClient(supabaseUrl , supabaseKey)
console.log(client);

let accountFrom = document.getElementById('account_form')
let loginFrom = document.getElementById('login_form')

if(accountFrom){

accountFrom.addEventListener('submit' , async (e)=>{
e.preventDefault()

    let name = document.getElementById('user_pn').value.trim()
    let email = document.getElementById('user_email').value.trim()
    let password = document.getElementById('user_password').value.trim()
    let d = document.getElementById('user_d').value.trim()
    let dt = document.getElementById('user_dt').value.trim()
    let ds = document.getElementById('user_ds').value.trim()
    

try{

const { user, error:authError } = await client.auth.signUp({
  email: email,
  password: password,
})
if (authError) {
    throw new Error(authError.message);
    
}
const { data, error:dbError } = await client
  .from('Appointment')
  .insert({ Name: name, 
    Email: email ,
     Password: password ,
      Doctor_Selection: d ,
       Date_time: dt ,
        Description: ds
    })
  .select()
console.log(data);

 if(dbError){
  alert(dbError.message)
 } 
 
  alert("User Appointment request gone");
  window.location.href = 'login.html'
  
}

catch(error){
alert(error.message)
 }


})
}

// login page

if (loginFrom) {
 
  loginFrom.addEventListener('submit' , async (e)=>{
    e.preventDefault()

    let login_email = document.getElementById('email').value.trim()
    let login_password = document.getElementById('password').value.trim()

const { data, error } = await client.auth.signInWithPassword({
  email: login_email,
  password: login_password,
})

if (error) {
  alert(error.message);
  
}
else{
console.log(data);
alert("user login successfully")
  window.location.href = 'About.html'
}



  })

 
}



// logout

const logOutBtn = document.getElementById('logOut');
if (logOutBtn) {
    logOutBtn.addEventListener('click', async () => {
        const { error } = await client.auth.signOut();
        if (error) {
            alert("Error logging out: " + error.message);
        } 
            window.location.href = 'index.html'; 
        
    });
}

// About file

async function loadDashboard() {
  const { data: { user } } = await client.auth.getUser();

  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  const { data, error } = await client
    .from('Appointment')
    .select('*')
    .eq('Email', user.email)
    .single();

  if (error) {
    console.log(error.message);
    return;
  }

  document.getElementById('userName').innerText = data.Name;
  document.getElementById('doctor').innerText = data.Doctor_Selection;
  document.getElementById('date').innerText = data.Date_time;
  document.getElementById('reason').innerText = data.Description;
}

if (document.getElementById('userName')) {
  loadDashboard();
}






// if (!login_email || !login_password) {
//   alert("Please fill all fields");
//   return;
// }













