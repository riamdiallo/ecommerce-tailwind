import './style.css'


document.querySelector('#app').innerHTML = `


<header class="bg-white shadow-sm">
  <nav class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

    <!-- Logo -->
    <a href="#" class="text-2xl font-bold text-indigo-600">
      Shoply
    </a>

    <!-- Navigation -->
    <ul class="flex gap-8 text-gray-700 font-medium">
      <li>
        <a href="#" class="text-indigo-600">Accueil</a>
      </li>
      <li>
        <a href="#" class="hover:text-indigo-600 transition-colors duration-200">Boutique</a>
      </li>
      <li>
        <a href="#" class="hover:text-indigo-600 transition-colors duration-200">Contact</a>
      </li>
    </ul>

    <!-- Panier -->
    <button class="bg-indigo-600 text-white px-5 py-2 rounded-lg
                   hover:bg-indigo-700 transition-colors duration-200">
      Panier (0)
    </button>
  </nav>

          <!-- Bouton menu mobile -->
      <button id="menu-button"
        class="md:hidden text-gray-700 text-2xl"
        aria-label="Ouvrir le menu"
        aria-expanded="false">
        ☰
      </button>
    </div>
  </nav>

  <!-- Navigation mobile -->
  <ul id="mobile-menu" class="hidden md:hidden flex-col gap-4 px-6 pb-5 text-gray-700 font-medium">
    <li><a href="#" class="block hover:text-indigo-600">Accueil</a></li>
    <li><a href="#" class="block hover:text-indigo-600">Boutique</a></li>
    <li><a href="#" class="block hover:text-indigo-600">Contact</a></li>
  </ul>

  </header>

  <main class="min-h-screen bg-gray-50">
  <section class="max-w-7xl mx-auto px-6 py-8 md:py-12
                grid grid-cols-1 md:grid-cols-2
                items-center gap-12">

  <!-- Texte -->
  <div class=" px-6 self-start -mt-6">
    <span class="inline-block bg-indigo-100 text-indigo-700
                ml-8 px-6 py-2 rounded-full text-sm font-semibold">
      Nouvelle collection
    </span>

    <h2 class="mt-4 px-4 text-4xl md:text-6xl font-bold
               text-gray-900 leading-tight">
      Découvrez notre collection
    </h2>

    <p class=" px-4 mt-6 text-gray-600 text-lg leading-relaxed">
      Trouvez les produits qui correspondent à votre style.
      Profitez d'une sélection pensée pour vous.
    </p>

    <div class=" mt-12 px-4 mt-10 flex flex-wrap gap-4">
        <a href="#boutique"
         class="bg-indigo-600 text-white px-8 py-3 rounded-lg
                hover:bg-indigo-700 transition-colors duration-200">
         Découvrir la boutique
        </a>

       <a href="#produits"
         class="border border-gray-300 text-gray-700 px-8 py-3
                rounded-lg hover:bg-gray-100 transition-colors duration-200">
         Nos produits
       </a>
    </div>
  </div>

  <!-- Image -->
  <div class="relative">
    <img
      src="/images/banners/hero.png"
      alt="Présentation de la collection Shoply"
      class="w-full h-80 md:h-[500px] object-cover rounded-2xl shadow-lg"
    >
  </div>

</section>

<!-- Section Nos produits -->
<section id="produits" class="max-w-7xl mx-auto px-6 py-16">

  <div class="text-center mb-12">
    <h2 class="text-3xl md:text-4xl font-bold text-gray-900">
      Nos produits
    </h2>

    <p class="mt-4 text-gray-600">
      Découvrez notre sélection du moment.
    </p>
  </div>

  <!-- Grille des produits -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

      <!-- Produit 1 -->
<article class="bg-white rounded-2xl shadow-sm overflow-hidden
                group hover:shadow-lg transition-shadow duration-300">

  <div class="bg-gray-100 overflow-hidden">
    <img
      src="/images/products/sac.jpg"
      alt="Sac à main beige"
      class="w-full h-64 object-cover group-hover:scale-105
             transition-transform duration-300"
    >
  </div>

  <div class="p-5">
    <p class="text-sm text-indigo-600 font-medium">
      Accessoires
    </p>

    <h3 class="mt-2 text-lg font-semibold text-gray-900">
      Sac à main élégant
    </h3>

    <div class="mt-4 flex justify-between items-center">
      <span class="text-xl font-bold text-gray-900">49,90 €</span>

      <button class="bg-indigo-600 text-white px-4 py-2 rounded-lg
                     hover:bg-indigo-700 transition-colors duration-200">
        Ajouter
      </button>
    </div>
  </div>
</article>

  </div>

</section>
  </main>
`;

  const menuButton = document.querySelector('#menu-button')
const mobileMenu = document.querySelector('#mobile-menu')

menuButton.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden')

  const isExpanded = !mobileMenu.classList.contains('hidden')
  menuButton.setAttribute('aria-expanded', isExpanded)
})