import './style.css'

import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="bg-white shadow-sm">
    <nav class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
      <h1 class="text-2xl font-bold text-indigo-600">Shoply</h1>

      <ul class="flex gap-8 text-gray-700">
        <li><a href="#">Accueil</a></li>
        <li><a href="#">Boutique</a></li>
        <li><a href="#">Contact</a></li>
      </ul>

      <button class="bg-indigo-600 text-white px-5 py-2 rounded-lg">
        Panier (0)
      </button>
    </nav>
  </header>

  <main class="min-h-screen bg-gray-50">
    <section class="max-w-7xl mx-auto px-6 py-20">
      <h2 class="text-5xl font-bold text-gray-900">
        Découvrez notre collection
      </h2>

      <p class="mt-4 text-gray-600 text-lg">
        Trouvez les produits qui correspondent à votre style.
      </p>

      <button class="mt-8 bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700">
        Découvrir
      </button>
    </section>
  </main>
`