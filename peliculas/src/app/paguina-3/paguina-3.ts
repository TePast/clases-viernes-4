import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MoviesService, Movie } from '../movies.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paguina-3',
  imports: [RouterLink, CommonModule],
  templateUrl: './paguina-3.html',
  styleUrl: './paguina-3.css',
})
export class Paguina3 implements OnInit {
  watchLaterMovies: Movie[] = [];

  constructor(private moviesService: MoviesService) {}

  ngOnInit(): void {
    this.watchLaterMovies = this.moviesService.getWatchLaterMovies();
  }

  clearWatchLater(): void {
    if (confirm('¿Estás seguro de que quieres limpiar todo el historial de "Ver Más Tarde"?')) {
      this.moviesService.clearWatchLater();
      this.watchLaterMovies = [];
    }
  }
}
