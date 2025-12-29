import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArticleService } from '../services/article.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="article-header">
      <div class="container">
        <a routerLink="/" class="back-link">← Retour au blog</a>
      </div>
    </div>
    
    <div class="container">
      <article class="article-content" [innerHTML]="content"></article>
    </div>
  `,
  styles: [`
    .article-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem 0;
      box-shadow: 0 4px 20px rgba(102, 126, 234, 0.2);
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .back-link {
      color: white;
      text-decoration: none;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      background: rgba(255,255,255,0.1);
      border-radius: 8px;
      transition: all 0.3s ease;
      backdrop-filter: blur(10px);
    }

    .back-link:hover {
      background: rgba(255,255,255,0.2);
      transform: translateX(-4px);
    }

    .article-content {
      background: white;
      padding: 3rem;
      margin: 3rem auto;
      border-radius: 16px;
      box-shadow: 0 4px 30px rgba(0,0,0,0.08);
      line-height: 1.8;
    }

    .article-content :deep(h1) {
      font-size: 2.5rem;
      color: #2d3748;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 3px solid #667eea;
    }

    .article-content :deep(h2) {
      font-size: 1.75rem;
      color: #4a5568;
      margin: 2rem 0 1rem;
      position: relative;
      padding-left: 1rem;
    }

    .article-content :deep(h2::before) {
      content: '▸';
      position: absolute;
      left: 0;
      color: #667eea;
    }

    .article-content :deep(p) {
      margin-bottom: 1.5rem;
      font-size: 1.1rem;
      color: #4a5568;
    }

    .article-content :deep(strong) {
      color: #667eea;
      font-weight: 600;
    }

    .article-content :deep(code) {
      background: linear-gradient(135deg, #f7fafc, #edf2f7);
      padding: 0.2rem 0.6rem;
      border-radius: 4px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.9em;
      color: #764ba2;
      border: 1px solid #e2e8f0;
    }

    .article-content :deep(pre) {
      background: #2d3748;
      color: #e2e8f0;
      padding: 1.5rem;
      border-radius: 8px;
      overflow-x: auto;
      margin: 1.5rem 0;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }

    .article-content :deep(pre code) {
      background: none;
      border: none;
      padding: 0;
      color: inherit;
    }

    .article-content :deep(ul), .article-content :deep(ol) {
      margin: 1.5rem 0;
      padding-left: 2rem;
    }

    .article-content :deep(li) {
      margin-bottom: 0.75rem;
      color: #4a5568;
    }

    .article-content :deep(blockquote) {
      border-left: 4px solid #667eea;
      padding-left: 1.5rem;
      margin: 2rem 0;
      font-style: italic;
      color: #718096;
      background: #f7fafc;
      padding: 1rem 1.5rem;
      border-radius: 0 8px 8px 0;
    }

    @media (max-width: 768px) {
      .article-content {
        padding: 2rem 1.5rem;
        margin: 2rem 1rem;
      }

      .article-content :deep(h1) {
        font-size: 2rem;
      }
    }
  `]
})
export class ArticleComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private articleService = inject(ArticleService);
  private sanitizer = inject(DomSanitizer);
  content: SafeHtml = '';
  private meta = inject(Meta);
  private title = inject(Title);

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug')!;

    // Charger les métadonnées depuis articles.json
    this.articleService.getArticles().subscribe(articles => {
      const article = articles.find(a => a.slug === slug);
      if (article) {
        this.title.setTitle(article.title);
        this.meta.updateTag({ name: 'description', content: article.description });
      }
    });

    this.articleService.getArticleContent(slug).subscribe(html => {
      this.content = this.sanitizer.bypassSecurityTrustHtml(html);
    });
  }
}
