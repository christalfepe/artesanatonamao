const version = 2;
const cachename = 'artesanato-cache-v' + version;

const arquivos = [
  "./",
  "./index.html",
  "./script.js",
  "./manifest.json",
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js",
  "https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js",
  "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css",
  "./imagens/offline-artesao.jpg"
];

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(cachename).then(function(cache) {
      console.log('Cache aberto para Artesanato na Mão SC');
      return cache.addAll(arquivos).catch(error => {
        console.log('Erro ao adicionar ao cache:', error);
      });
    })
  );
});

self.addEventListener('fetch', function(event) {
  if (event.request.url.includes('api.artesanato.com')) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response.status === 200) {
            let responseClone = response.clone();
            caches.open(cachename).then(cache => {
              cache.put(event.request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          return caches.match(event.request).then(response => {
            return response || caches.match('./index.html');
          });
        })
    );
  } else {
    event.respondWith(
      caches.match(event.request).then(function(response) {
        if (response !== undefined) {
          return response;
        } else {
          return fetch(event.request).then(function (response) {
            let responseClone = response.clone();
            
            caches.open(cachename).then(function (cache) {
              cache.put(event.request, responseClone);
            });
            return response;
          }).catch(function () {
            if (event.request.destination === 'image') {
              return caches.match('./imagens/offline-artesao.jpg');
            }
            return caches.match('./index.html');
          });
        }
      })
    );
  }
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(keyList) {
      return Promise.all(keyList.map(function(key) {
        if (key !== cachename) {
          console.log('Removendo cache antigo:', key);
          return caches.delete(key);
        }
      }));
    })
  );
});