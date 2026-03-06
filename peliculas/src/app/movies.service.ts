import { Injectable } from '@angular/core';

export interface Movie {
  id: number;
  name: string;
  category: string;
  image: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class MoviesService {
  private movies: Movie[] = [
    // Terror
    { id: 1, name: 'The Conjuring', category: 'terror', image: '/img/0d7a3aef18b1eb97e70a5148e2a2646f.jpg', description: 'Una familia contacta a investigadores paranormales para lidiar con una presencia maligna en su casa embrujada. Una historia de terror psicológico que explora el miedo a lo desconocido.' },
    { id: 2, name: 'Hereditary', category: 'terror', image: '/img/0e44b6bfd005143da5862c20405e6bf1.png', description: 'Después de la muerte de su madre, una familia comienza a experimentar eventos sobrenaturales inexplicables. Un thriller psicológico que profundiza en el trauma familiar.' },
    { id: 3, name: 'Get Out', category: 'terror', image: '/img/25644b95de790aea9e0cb3d19b17a945.png', description: 'Un joven afroamericano visita a la familia de su novia blanca y descubre oscuros secretos. Una crítica social envuelta en suspense y horror.' },
    { id: 4, name: 'It', category: 'terror', image: '/img/4b3dd8900b9635955aeefd0d8e5e3da5.png', description: 'Un grupo de niños enfrenta a un payaso asesino que se alimenta de sus miedos. Basada en la novela de Stephen King, una historia de amistad y terror.' },
    // Comedia
    { id: 5, name: 'The Hangover', category: 'comedia', image: '/img/5f2cec9d7c7078209559b2838b427b2f.png', description: 'Tres amigos pierden a su amigo en una despedida de soltero en Las Vegas. Una comedia llena de situaciones absurdas y resacas épicas.' },
    { id: 6, name: 'Superbad', category: 'comedia', image: '/img/62b75f14e92af41022df8517d6a0a5d6.png', description: 'Dos adolescentes nerds intentan impresionar a sus crush en la fiesta de graduación. Una comedia adolescente clásica sobre amistad y primeros amores.' },
    { id: 7, name: 'Groundhog Day', category: 'comedia', image: '/img/864598104d83374578ab53f3822d71f6.png', description: 'Un meteorólogo arrogante queda atrapado en un bucle temporal. Una comedia filosófica sobre el cambio personal y el destino.' },
    { id: 8, name: 'Dumb and Dumber', category: 'comedia', image: '/img/90f45dc7cd39d51beec7f2fc32c32bb2.png', description: 'Dos amigos tontos emprenden un viaje para devolver una maleta perdida. Una comedia slapstick llena de momentos hilarantes.' },
    // Aventura
    { id: 9, name: 'Indiana Jones', category: 'aventura', image: '/img/ef58f7ffe086514aa0164c7fc4f6cea8.png', description: 'Un arqueólogo aventurero busca reliquias antiguas alrededor del mundo. Acción, misterio y exploración en una serie icónica.' },
    { id: 10, name: 'Jurassic Park', category: 'aventura', image: '/img/fef925c04b92110c58bdaff3ab80de40.png', description: 'Los dinosaurios son revividos mediante ingeniería genética. Una aventura de supervivencia en una isla llena de criaturas prehistóricas.' },
    { id: 11, name: 'Pirates of the Caribbean', category: 'aventura', image: '/img/0d7a3aef18b1eb97e70a5148e2a2646f.jpg', description: 'Un capitán pirata busca venganza contra un antiguo enemigo. Mar, tesoros y batallas épicas en alta mar.' },
    { id: 12, name: 'The Lord of the Rings', category: 'aventura', image: '/img/0e44b6bfd005143da5862c20405e6bf1.png', description: 'Un hobbit emprende una misión para destruir un anillo poderoso. Una épica fantasía llena de magia, amistad y guerra.' },
  ];

  getMovies(): Movie[] {
    return this.movies;
  }

  getMovieById(id: number): Movie | undefined {
    return this.movies.find(movie => movie.id === id);
  }

  getMoviesByCategory(category: string): Movie[] {
    return this.movies.filter(movie => movie.category === category);
  }

  // LocalStorage for "Ver Más Tarde"
  getWatchLater(): number[] {
    const stored = localStorage.getItem('watchLater');
    return stored ? JSON.parse(stored) : [];
  }

  addToWatchLater(id: number): void {
    const list = this.getWatchLater();
    if (!list.includes(id)) {
      list.push(id);
      localStorage.setItem('watchLater', JSON.stringify(list));
    }
  }

  removeFromWatchLater(id: number): void {
    const list = this.getWatchLater();
    const index = list.indexOf(id);
    if (index > -1) {
      list.splice(index, 1);
      localStorage.setItem('watchLater', JSON.stringify(list));
    }
  }

  clearWatchLater(): void {
    localStorage.removeItem('watchLater');
  }

  getWatchLaterMovies(): Movie[] {
    const ids = this.getWatchLater();
    return ids.map(id => this.getMovieById(id)).filter(movie => movie !== undefined) as Movie[];
  }
}