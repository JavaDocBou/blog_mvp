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
    <div class="hero">
      <div class="console-header">
        <span class="console-btn close"></span>
        <span class="console-btn minimize"></span>
        <span class="console-btn maximize"></span>
      </div>
      <h1 class="glitch" data-text="Mon Blog Humour">Mon Blog Humour</h1>
      <p class="subtitle">// Parce que le code et les blagues, c'est mieux ensemble</p>
    </div>

    <div class="container">
      <div class="articles-grid">
        @for (article of articles; track article.slug) {
          <article class="article-card">
            <div class="card-header">
              <span class="file-icon">📝</span>
              <span class="date">{{ article.date | date:'dd/MM/yyyy' }}</span>
            </div>
            <h2>
              <a [routerLink]="['/article', article.slug]">{{ article.title }}</a>
            </h2>
            <p class="description">{{ article.description }}</p>
            <div class="tags">
              @for (tag of article.tags; track tag) {
                <span class="tag">#{{ tag }}</span>
              }
            </div>
            <div class="read-more">
              <a [routerLink]="['/article', article.slug]">
                Lire l'article <span class="arrow">→</span>
              </a>
            </div>
          </article>
        }
      </div>
    </div>
  `,
  styles: [`
    .hero {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 4rem 2rem 5rem;
      text-align: center;
      position: relative;
      overflow: hidden;
      box-shadow: 0 10px 40px rgba(102, 126, 234, 0.3);
    }

    .console-header {
      max-width: 800px;
      margin: 0 auto 1.5rem;
      display: flex;
      gap: 8px;
      justify-content: flex-start;
    }

    .console-btn {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      display: inline-block;
    }

    .close { background: #ff5f56; }
    .minimize { background: #ffbd2e; }
    .maximize { background: #27c93f; }

    .glitch {
      font-size: 3.5rem;
      font-weight: 700;
      color: white;
      text-shadow: 2px 2px 0px rgba(0,0,0,0.2);
      margin-bottom: 1rem;
      position: relative;
    }

    .subtitle {
      font-family: 'JetBrains Mono', monospace;
      color: rgba(255,255,255,0.9);
      font-size: 1.1rem;
      margin-top: 0.5rem;
    }

    .container {
      max-width: 1000px;
      margin: -3rem auto 4rem;
      padding: 0 2rem;
    }

    .articles-grid {
      display: grid;
      gap: 2rem;
    }

    .article-card {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
      transition: all 0.3s ease;
      border: 2px solid transparent;
      position: relative;
      overflow: hidden;
    }

    .article-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 4px;
      height: 100%;
      background: linear-gradient(135deg, #667eea, #764ba2);
      transform: scaleY(0);
      transition: transform 0.3s ease;
    }

    .article-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 40px rgba(102, 126, 234, 0.2);
      border-color: #667eea;
    }

    .article-card:hover::before {
      transform: scaleY(1);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }

    .file-icon {
      font-size: 1.5rem;
    }

    .date {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.85rem;
      color: #718096;
      background: #f7fafc;
      padding: 0.25rem 0.75rem;
      border-radius: 6px;
    }

    h2 {
      font-size: 1.75rem;
      margin-bottom: 1rem;
      line-height: 1.3;
    }

    h2 a {
      color: #2d3748;
      text-decoration: none;
      transition: color 0.2s ease;
    }

    h2 a:hover {
      color: #667eea;
    }

    .description {
      color: #4a5568;
      margin-bottom: 1.5rem;
      font-size: 1.05rem;
    }

    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .tag {
      background: linear-gradient(135deg, #f0f4ff, #e8f0fe);
      color: #667eea;
      padding: 0.4rem 1rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
      border: 1px solid #cbd5e0;
      transition: all 0.2s ease;
    }

    .tag:hover {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border-color: #667eea;
      transform: translateY(-2px);
    }

    .read-more {
      margin-top: auto;
    }

    .read-more a {
      color: #667eea;
      font-weight: 600;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      transition: gap 0.3s ease;
    }

    .read-more a:hover {
      gap: 1rem;
    }

    .arrow {
      display: inline-block;
      transition: transform 0.3s ease;
    }

    .read-more a:hover .arrow {
      transform: translateX(4px);
    }

    @media (max-width: 768px) {
      .glitch {
        font-size: 2.5rem;
      }
      
      .hero {
        padding: 3rem 1.5rem 4rem;
      }
      
      .container {
        padding: 0 1rem;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  private articleService = inject(ArticleService);
  articles: Article[] = [];

  ngOnInit() {
    this.articleService.getArticles().subscribe(articles => this.articles = articles);
  }
}
