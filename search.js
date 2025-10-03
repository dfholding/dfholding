// Simple client-side search index
(function(){
  const PAGES = [
    { href: "index.html", title: "Accueil", body: "DF Holding BTP Informatique Import-Export" },
    { href: "btp.html", title: "BTP", body: "Construction Rénovation Génie civil Devis Projets Galerie Témoignages" },
    { href: "informatique.html", title: "Informatique", body: "Développement Maintenance Vente matériel Infographie Support" },
    { href: "import-export.html", title: "Import-Export", body: "Catalogue Produits Origine Spécifications Prix Procédures Partenariat" },
    { href: "carrieres.html", title: "Carrières", body: "Offres d'emploi Candidature en ligne" },
    { href: "blog.html", title: "Blog / Actualités", body: "Articles Projets Événements Nouveautés" },
    { href: "contact.html", title: "Contact", body: "Formulaire Adresse Téléphone Email Carte" }
  ];

  function normalize(s){
    return String(s).toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  }

  window.searchIndex = function(query){
    const q = normalize(query);
    if (!q) return [];
    return PAGES.map(page => {
      const hay = normalize(page.title + " " + page.body);
      const idx = hay.indexOf(q);
      if (idx === -1) return null;
      const start = Math.max(0, idx - 30);
      const end = Math.min(hay.length, idx + q.length + 60);
      const snippet = page.body.substring(Math.max(0, idx - 20), Math.min(page.body.length, idx + q.length + 40));
      return { href: page.href, title: page.title, snippet };
    }).filter(Boolean);
  };
})();

