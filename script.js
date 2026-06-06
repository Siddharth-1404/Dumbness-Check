  function calculateDumbness() {
    // Get the value the user typed in
    let userName = document.getElementById("nameinput").value;
    
    // Check if they actually typed something
    if (userName.trim() === "") {
      alert("Hey! You have to enter a name first!");
    } else {
      // Generate a random dumbness percentage
      let randomPercentage = Math.floor(Math.random() * 101);
      
      // Trigger your funny alert with random percentage
      alert("Processing brain waves for " + userName + "...\nResult: " + randomPercentage + "% Dumb! 🤪");
    }
  }





