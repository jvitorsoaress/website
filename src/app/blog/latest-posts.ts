import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../language.service';
import { Post, formatPostDate, readingMinutes, sortedPosts } from './posts';

@Component({
  selector: 'app-latest-posts',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './latest-posts.html',
  styleUrl: './latest-posts.css'
})
export class LatestPosts {
  readonly languageService = inject(LanguageService);
  readonly posts = sortedPosts.slice(0, 3);

  content(post: Post) {
    return post.content[this.languageService.language()];
  }

  date(post: Post) {
    return formatPostDate(post.date, this.languageService.language(), 'short');
  }

  minutes(post: Post) {
    return readingMinutes(this.content(post));
  }
}
