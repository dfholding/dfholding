// Exemple de fonction pour gérer la soumission du formulaire
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
  
    // Envoyer les données ou afficher un message
    alert(`Merci ${name}, votre message a été envoyé !`);
    document.getElementById('contact-form').reset();
  });