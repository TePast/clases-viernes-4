import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MoviesService, Movie } from '../movies.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paguina-2',
  imports: [CommonModule, RouterLink],
  templateUrl: './paguina-2.html',
  styleUrl: './paguina-2.css',
})
export class Paguina2 implements OnInit {
  movie: Movie | undefined;

  constructor(private route: ActivatedRoute, private moviesService: MoviesService) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.movie = this.moviesService.getMovieById(id);
  }

  addToWatchLater(): void {
    if (this.movie) {
      this.moviesService.addToWatchLater(this.movie.id);
      alert('Agregado a Ver Más Tarde');
    }
  }
}
