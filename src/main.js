import './style.css'


document.querySelector('#app').innerHTML = `


<header class="bg-white dark:bg-gray-900 shadow-sm dark:shadow-gray-800/50 border-b border-transparent dark:border-gray-800 transition-colors duration-300">
  <nav class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

    <!-- Logo -->
    <a href="#" class="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
      Shoply
    </a>

    <!-- Navigation -->
    <ul class="hidden md:flex gap-8 text-gray-700 dark:text-gray-200 font-medium">
      <li>
        <a href="#" class="text-indigo-600 dark:text-indigo-400">Accueil</a>
      </li>
      <li>
        <a href="#produits" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">Boutique</a>
      </li>
      <li>
        <a href="#contact" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">Contact</a>
      </li>
    </ul>

    <!-- Actions (Thème + Panier + Menu mobile) -->
    <div class="flex items-center gap-3">
      <!-- Bouton thème Light / Dark -->
      <button id="theme-toggle"
        type="button"
        class="p-2 rounded-lg border border-gray-200 dark:border-gray-700
               bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-amber-300
               hover:bg-gray-200 dark:hover:bg-gray-700
               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
               active:scale-95 transition-all duration-200 cursor-pointer"
        aria-label="Activer le mode sombre"
        title="Changer de thème">
        <span id="theme-icon" aria-hidden="true">🌙</span>
      </button>

      <!-- Panier -->
      <button class="bg-indigo-600 dark:bg-indigo-500 text-white px-5 py-2 rounded-lg
                     hover:bg-indigo-700 dark:hover:bg-indigo-600
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900
                     active:scale-95 transition-all duration-200 cursor-pointer">
        Panier (0)
      </button>

      <!-- Bouton menu mobile -->
      <button id="menu-button"
        type="button"
        class="md:hidden text-gray-700 dark:text-gray-200 text-2xl p-1 rounded-lg
               hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
        aria-label="Ouvrir le menu"
        aria-expanded="false">
        ☰
      </button>
    </div>
  </nav>

  <!-- Navigation mobile -->
  <ul id="mobile-menu" class="hidden md:hidden flex-col gap-4 px-6 pb-5 text-gray-700 dark:text-gray-200 font-medium border-t border-gray-100 dark:border-gray-800 pt-4">
    <li><a href="#" class="block hover:text-indigo-600 dark:hover:text-indigo-400">Accueil</a></li>
    <li><a href="#produits" class="block hover:text-indigo-600 dark:hover:text-indigo-400">Boutique</a></li>
    <li><a href="#contact" class="block hover:text-indigo-600 dark:hover:text-indigo-400">Contact</a></li>
  </ul>

  </header>

  <main class="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
  <section class="max-w-7xl mx-auto px-6 py-8 md:py-12
                grid grid-cols-1 md:grid-cols-2
                items-center gap-12">

  <!-- Texte -->
  <div class=" px-6 self-start -mt-6">
    <span class="inline-block bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300
                ml-8 px-6 py-2 rounded-full text-sm font-semibold">
      Nouvelle collection
    </span>

    <h1 class="mt-4 px-4 text-4xl md:text-6xl font-bold
               text-gray-900 dark:text-white leading-tight">
      Découvrez notre collection
    </h1>

    <p class=" px-4 mt-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
      Trouvez les produits qui correspondent à votre style.
      Profitez d'une sélection pensée pour vous.
    </p>

    <div class="mt-10 px-4 flex flex-wrap gap-4">
        <a href="#produits"
         class="bg-indigo-600 dark:bg-indigo-500 text-white px-8 py-3 rounded-lg
                hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors duration-200">
         Découvrir la boutique
        </a>

       <a href="#produits"
         class="border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 px-8 py-3
                rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
         Nos produits
       </a>
    </div>
  </div>

  <!-- Image -->
  <div class="relative">
    <img
      src="/images/banners/hero.png"
      alt="Présentation de la collection Shoply"
      class="w-full h-80 md:h-[500px] object-cover rounded-2xl shadow-lg dark:shadow-gray-900/60"
    >
  </div>

</section>


<!-- Section Nos produits -->
<section id="produits" class="max-w-7xl mx-auto px-6 py-16">

  <div class="text-center mb-12">
    <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
      Nos produits
    </h2>

    <p class="mt-4 text-gray-600 dark:text-gray-400">
      Découvrez notre sélection du moment.
    </p>
  </div>

  <!-- Grille des produits -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

    <!-- Produit 1 -->
    <article class="bg-white dark:bg-gray-900 rounded-2xl shadow-sm dark:shadow-none
                    border border-transparent dark:border-gray-800 overflow-hidden
                    group hover:shadow-lg dark:hover:border-gray-700 transition-all duration-300">

      <div class="bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <img src="/images/produits/sac.png"
             alt="Sac à main beige"
             class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300">
      </div>

      <div class="p-5">
        <p class="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
          Accessoires
        </p>

        <h3 class="mt-2 text-lg font-semibold text-gray-900 dark:text-white">
          Sac à main élégant
        </h3>

        <div class="mt-4 flex justify-between items-center">
          <span class="text-xl font-bold text-gray-900 dark:text-gray-100">49,90 €</span>

          <button type="button"
                  data-name="Sac à main élégant"
                  data-price="49.90"
                  class="add-to-cart bg-indigo-600 dark:bg-indigo-500 text-white px-4 py-2 rounded-lg
                         hover:bg-indigo-700 dark:hover:bg-indigo-600 active:scale-95 transition-all duration-200 cursor-pointer">
            Ajouter
          </button>
        </div>
      </div>
    </article>

    <!-- Produit 2 -->
    <article class="bg-white dark:bg-gray-900 rounded-2xl shadow-sm dark:shadow-none
                    border border-transparent dark:border-gray-800 overflow-hidden
                    group hover:shadow-lg dark:hover:border-gray-700 transition-all duration-300">

      <div class="bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <img src="/images/produits/sneakers.png"
             alt="Sneakers blanches"
             class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300">
      </div>

      <div class="p-5">
        <p class="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
          Chaussures
        </p>

        <h3 class="mt-2 text-lg font-semibold text-gray-900 dark:text-white">
          Sneakers classiques
        </h3>

        <div class="mt-4 flex justify-between items-center">
          <span class="text-xl font-bold text-gray-900 dark:text-gray-100">59,90 €</span>

          <button type="button"
                  data-name="Sneakers classiques"
                  data-price="59.90"
                  class="add-to-cart bg-indigo-600 dark:bg-indigo-500 text-white px-4 py-2 rounded-lg
                         hover:bg-indigo-700 dark:hover:bg-indigo-600 active:scale-95 transition-all duration-200 cursor-pointer">
            Ajouter
          </button>
        </div>
      </div>
    </article>

    <!-- Produit 3 -->
    <article class="bg-white dark:bg-gray-900 rounded-2xl shadow-sm dark:shadow-none
                    border border-transparent dark:border-gray-800 overflow-hidden
                    group hover:shadow-lg dark:hover:border-gray-700 transition-all duration-300">

      <div class="bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <img src="/images/produits/montre.png"
             alt="Montre élégante"
             class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300">
      </div>

      <div class="p-5">
        <p class="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
          Accessoires
        </p>

        <h3 class="mt-2 text-lg font-semibold text-gray-900 dark:text-white">
          Montre minimaliste
        </h3>

        <div class="mt-4 flex justify-between items-center">
          <span class="text-xl font-bold text-gray-900 dark:text-gray-100">79,90 €</span>

          <button type="button"
                  data-name="Montre minimaliste"
                  data-price="79.90"
                  class="add-to-cart bg-indigo-600 dark:bg-indigo-500 text-white px-4 py-2 rounded-lg
                         hover:bg-indigo-700 dark:hover:bg-indigo-600 active:scale-95 transition-all duration-200 cursor-pointer">
            Ajouter
          </button>
        </div>
      </div>
    </article>

    <!-- Produit 4 -->
    <article class="bg-white dark:bg-gray-900 rounded-2xl shadow-sm dark:shadow-none
                    border border-transparent dark:border-gray-800 overflow-hidden
                    group hover:shadow-lg dark:hover:border-gray-700 transition-all duration-300">

      <div class="bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <img src="/images/produits/shirt.png"
             alt="Sweat-shirt beige"
             class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300">
      </div>

      <div class="p-5">
        <p class="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
          Vêtements
        </p>

        <h3 class="mt-2 text-lg font-semibold text-gray-900 dark:text-white">
          Sweat-shirt confort
        </h3>

        <div class="mt-4 flex justify-between items-center">
          <span class="text-xl font-bold text-gray-900 dark:text-gray-100">39,90 €</span>

          <button type="button"
                  data-name="Sweat-shirt confort"
                  data-price="39.90"
                  class="add-to-cart bg-indigo-600 dark:bg-indigo-500 text-white px-4 py-2 rounded-lg
                         hover:bg-indigo-700 dark:hover:bg-indigo-600 active:scale-95 transition-all duration-200 cursor-pointer">
            Ajouter
          </button>
        </div>
      </div>
    </article>

  </div>
</section>

<!-- Section Contact -->
<section id="contact" class="max-w-7xl mx-auto px-6 py-16">
  <div class="text-center mb-12">
    <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
      Contactez-nous
    </h2>
    <p class="mt-4 text-gray-600 dark:text-gray-400">
      Une question sur un produit ou une commande ? Envoyez-nous un message.
    </p>
  </div>

  <div class="max-w-2xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-sm dark:shadow-none
              border border-gray-200 dark:border-gray-800 p-6 sm:p-8 transition-colors duration-300">
    <form id="contact-form" novalidate class="space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <!-- Nom -->
        <div>
          <label for="contact-name" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
            Nom complet *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Ex. Camille Dupont"
            class="w-full rounded-lg border border-gray-300 dark:border-gray-700
                   bg-white dark:bg-gray-800 px-4 py-2.5 text-gray-900 dark:text-gray-100
                   placeholder:text-gray-400 dark:placeholder:text-gray-500
                   focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30
                   transition-colors duration-200"
          >
        </div>

        <!-- Email -->
        <div>
          <label for="contact-email" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
            Adresse e-mail *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="camille@exemple.fr"
            class="w-full rounded-lg border border-gray-300 dark:border-gray-700
                   bg-white dark:bg-gray-800 px-4 py-2.5 text-gray-900 dark:text-gray-100
                   placeholder:text-gray-400 dark:placeholder:text-gray-500
                   focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30
                   transition-colors duration-200"
          >
        </div>
      </div>

      <!-- Sujet -->
      <div>
        <label for="contact-subject" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
          Sujet
        </label>
        <select
          id="contact-subject"
          name="subject"
          class="w-full rounded-lg border border-gray-300 dark:border-gray-700
                 bg-white dark:bg-gray-800 px-4 py-2.5 text-gray-900 dark:text-gray-100
                 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30
                 transition-colors duration-200"
        >
          <option value="commande">Question sur une commande</option>
          <option value="produit">Information produit</option>
          <option value="retour">Retour ou échange</option>
          <option value="autre">Autre demande</option>
        </select>
      </div>

      <!-- Message -->
      <div>
        <label for="contact-message" class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows="4"
          required
          placeholder="Écrivez votre message (10 caractères minimum)..."
          class="w-full rounded-lg border border-gray-300 dark:border-gray-700
                 bg-white dark:bg-gray-800 px-4 py-2.5 text-gray-900 dark:text-gray-100
                 placeholder:text-gray-400 dark:placeholder:text-gray-500
                 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30
                 transition-colors duration-200 resize-y"
        ></textarea>
      </div>

      <!-- Checkbox -->
      <div class="flex items-start gap-3">
        <input
          id="contact-consent"
          name="consent"
          type="checkbox"
          required
          class="mt-1 size-4 rounded border-gray-300 dark:border-gray-600 accent-indigo-600
                 focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
        <label for="contact-consent" class="text-sm text-gray-600 dark:text-gray-300">
          J'accepte que mes informations soient utilisées pour traiter ma demande. *
        </label>
      </div>

      <!-- Retour visuel -->
      <div id="contact-feedback" role="status" aria-live="polite" class="hidden rounded-lg p-4 text-sm font-medium"></div>

      <!-- Bouton d'envoi -->
      <button
        type="submit"
        class="w-full sm:w-auto bg-indigo-600 dark:bg-indigo-500 text-white font-medium px-8 py-3 rounded-lg
               hover:bg-indigo-700 dark:hover:bg-indigo-600
               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900
               active:scale-95 transition-all duration-200 cursor-pointer"
      >
        Envoyer le message
      </button>
    </form>
  </div>
</section>
  </main>

  <footer class="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
      <p>&copy; 2026 Shoply. Tous droits réservés.</p>
      <div class="flex gap-6">
        <a href="#" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Accueil</a>
        <a href="#produits" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Boutique</a>
        <a href="#contact" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</a>
      </div>
    </div>
  </footer>
`;

const menuButton = document.querySelector('#menu-button')
const mobileMenu = document.querySelector('#mobile-menu')

menuButton.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden')

  const isExpanded = !mobileMenu.classList.contains('hidden')
  menuButton.setAttribute('aria-expanded', isExpanded)
})


// Gestion du thème Light / Dark
const themeToggle = document.querySelector('#theme-toggle')
const themeIcon = document.querySelector('#theme-icon')

// Récupérer le thème enregistré
const savedTheme = localStorage.getItem('theme')

// Appliquer le thème au chargement
if (savedTheme === 'dark') {
  document.documentElement.classList.add('dark')
} else if (savedTheme === 'light') {
  document.documentElement.classList.remove('dark')
}

const updateThemeUI = () => {
  const isDark = document.documentElement.classList.contains('dark')

  themeIcon.textContent = isDark ? '☀︎' : '⏾'

  themeToggle.setAttribute(
    'aria-label',
    isDark ? 'Activer le mode clair' : 'Activer le mode sombre'
  )
}

updateThemeUI()

themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark')

  localStorage.setItem('theme', isDark ? 'dark' : 'light')

  updateThemeUI()
})

// Validation et soumission du formulaire de contact
const contactForm = document.querySelector('#contact-form')
const contactFeedback = document.querySelector('#contact-feedback')

contactForm.addEventListener('submit', (event) => {
  event.preventDefault()

  const name = contactForm.elements.name.value.trim()
  const email = contactForm.elements.email.value.trim()
  const message = contactForm.elements.message.value.trim()
  const consent = contactForm.elements.consent.checked
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const showFeedback = (text, isError) => {
    contactFeedback.textContent = text
    contactFeedback.className = isError
      ? 'rounded-lg p-4 text-sm font-medium bg-red-50 text-red-700 border border-red-200 dark:bg-red-950/50 dark:text-red-300 dark:border-red-900'
      : 'rounded-lg p-4 text-sm font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-900'
  }

  if (!name) {
    showFeedback('Veuillez renseigner votre nom complet.', true)
    return
  }
  if (!emailRegex.test(email)) {
    showFeedback('Veuillez saisir une adresse e-mail valide.', true)
    return
  }
  if (message.length < 10) {
    showFeedback('Votre message doit contenir au moins 10 caractères.', true)
    return
  }
  if (!consent) {
    showFeedback('Veuillez accepter le traitement de vos informations.', true)
    return
  }

  showFeedback('Merci ! Votre message a bien été envoyé.', false)
  contactForm.reset()
})