function GenerateTicket() {
    const fullName = document.getElementById('full-name').value;
    const email = document.getElementById('email').value;
    const githubUsername = document.getElementById('github-username').value;
    const avatar = document.getElementById('avatar').files[0];

    if (!fullName || !email || !githubUsername || !avatar) {
        alert("Please fill in all fields and upload an avatar.");
        return;
    }
    if (!email.includes('@')) {
        alert("Please enter a valid email address.");
        return;
    }   
    if (!githubUsername) {
        alert("Please enter your GitHub username.");
        return;
    }
    if (!avatar.type.startsWith('image/')) {
        alert("Please upload a valid image file.");
        return;
    }
    console.log("Ticket Generated for:", fullName, email, githubUsername, avatar);
}

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('ticketForm');
  const avatarInput = document.getElementById('avatar');

  
  avatarInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      let preview = document.getElementById('avatar-preview');
      if (!preview) {
        preview = document.createElement('img');
        preview.id = 'avatar-preview';
        preview.style.maxWidth = '100px';
        preview.style.display = 'block';
        preview.style.margin = '10px auto';
        avatarInput.parentNode.appendChild(preview);
      }
      preview.src = URL.createObjectURL(file);
    }
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const fullName = document.getElementById('full-name').value.trim();
    const email = document.getElementById('email').value.trim();
    const githubUsername = document.getElementById('github-username').value.trim();
    const avatar = avatarInput.files[0];

    if (!fullName || !email || !githubUsername || !avatar) {
      alert('Please fill in all fields and upload an avatar.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }
    if (!avatar.type.startsWith('image/')) {
      alert('Please upload a valid image file.');
      return;
    }
  
    const reader = new FileReader();
    reader.onload = function(event) {
      const ticketNumber = '#3264'; // You can randomize this if you want
      const ticketHTML = `
        <div class="ticket">
          <div class="ticket-left">
            <div>
              <div class="ticket-header">
                <img src='./assets/images/logo-mark.svg' alt='Conference Logo' class='ticket-logo'/>
                <span class='ticket-title'>Coding Conf</span>
              </div>
              <div class="ticket-event-info">Jan 31, 2025 &nbsp;/&nbsp; Austin, TX</div>
            </div>
            <div class="ticket-user">
              <img src="${event.target.result}" alt="Avatar" class="ticket-avatar" />
              <div class="ticket-user-info">
                <div class="ticket-name">${fullName}</div>
                <div class="ticket-github">@${githubUsername}</div>
              </div>
            </div>
          </div>
          <div class="ticket-divider"></div>
          <div class="ticket-right">
            <div class="ticket-number">${ticketNumber}</div>
          </div>
        </div>
      `;
      document.getElementById('ticket-preview').innerHTML = ticketHTML;
      document.getElementById('ticket-preview').style.display = 'block';
      document.getElementById('congrats-name').textContent = fullName;
      document.getElementById('congrats-email').textContent = email;
      document.getElementById('congrats-header').style.display = 'block';
      form.style.display = 'none';
    };
    reader.readAsDataURL(avatar);
  });
});