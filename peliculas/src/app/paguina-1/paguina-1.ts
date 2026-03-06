import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MoviesService, Movie } from '../movies.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paguina-1',
  imports: [RouterLink, CommonModule],
  templateUrl: './paguina-1.html',
  styleUrl: './paguina-1.css',
})
export class Paguina1 implements OnInit {
  terrorMovies: Movie[] = [];
  comediaMovies: Movie[] = [];
  aventuraMovies: Movie[] = [];

  constructor(private moviesService: MoviesService) {}

  ngOnInit(): void {
    this.terrorMovies = this.moviesService.getMoviesByCategory('terror');
    this.comediaMovies = this.moviesService.getMoviesByCategory('comedia');
    this.aventuraMovies = this.moviesService.getMoviesByCategory('aventura');
  }
}
