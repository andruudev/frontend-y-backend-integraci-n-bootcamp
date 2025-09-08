document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.getElementById('photo-gallery');
    const loadPhotosButton = document.getElementById('load-photos');
    const exploreGalleryButton = document.getElementById('explore-gallery');

    const unsplashApiKey = '_TosBcKNheDBafRZW1kHbCSxJHKV1I5EnD5PVPjmaXU'; 
    const unsplashUrl = `https://api.unsplash.com/photos/random?query=nature&count=6&client_id=${unsplashApiKey}`;

    async function fetchPhotos() {
        try {
            const response = await fetch(unsplashUrl);
            if (!response.ok) {
                throw new Error('Error al cargar fotos');
            }
            const photos = await response.json();
            
            gallery.innerHTML = ''; 

            photos.forEach(photo => {
                const photoCard = document.createElement('div');
                photoCard.classList.add('photo-card');
                
                photoCard.innerHTML = `
                    <img src="${photo.urls.regular}" alt="${photo.alt_description || 'Foto de naturaleza'}">
                    <p>Fotógrafo: ${photo.user.name}</p>
                `;
                
                gallery.appendChild(photoCard);
            });
        } catch (error) {
            gallery.innerHTML = '<p>No se pudieron cargar las fotos. Intenta de nuevo más tarde.</p>';
            console.error(error);
        }
    }

    loadPhotosButton.addEventListener('click', fetchPhotos);
    exploreGalleryButton.addEventListener('click', () => {
        document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
    });

    // fetchPhotos();
});