import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ArticleService } from '../services/article.service';
import { Article } from '../models/article.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <h1>Mon Blog Humour</h1>
      <div class="articles-list">
        @for (article of articles; track article.slug) {
          <article class="article-card">
            <h2><a [routerLink]="['/article', article.slug]">{{ article.title }}</a></h2>
            <p class="date">{{ article.date | date:'dd/MM/yyyy' }}</p>
            <p>{{ article.description }}</p>
            <div class="tags">
              @for (tag of article.tags; track tag) {
                <span class="tag">{{ tag }}</span>
              }
            </div>
          </article>
        }
      </div>
    </div>
  `,
  styles: [`
    .container { max-width: 800px; margin: 0 auto; padding: 2rem; }
    h1 { font-size: 2.5rem; margin-bottom: 2rem; }
    .article-card { border-bottom: 1px solid #eee; padding: 1.5rem 0; }
    .article-card h2 a { color: #333; text-decoration: none; }
    .article-card h2 a:hover { color: #007bff; }
    .date { color: #666; font-size: 0.9rem; }
    .tags { display: flex; gap: 0.5rem; margin-top: 0.5rem; }
    .tag { background: #f0f0f0; padding: 0.25rem 0.75rem; border-radius: 12px; font-size: 0.85rem; }
  `]
})
export class HomeComponent implements OnInit {
  private articleService = inject(ArticleService);
  articles: Article[] = [];

  ngOnInit() {
    this.articleService.getArticles().subscribe(articles => this.articles = articles);
  }
}
