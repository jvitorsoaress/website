import { Component, computed, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../language.service';
import { Post, formatPostDate, readingMinutes, sortedPosts } from './posts';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css'
})
export class Blog {
  readonly languageService = inject(LanguageService);
  readonly activeTag = signal<string | null>(null);
  readonly tags = [...new Set(sortedPosts.flatMap(post => post.tags))].sort();

  readonly filteredPosts = computed(() => {
    const tag = this.activeTag();
    return tag ? sortedPosts.filter(post => post.tags.includes(tag)) : sortedPosts;
  });

  toggleTag(tag: string) {
    this.activeTag.update(current => (current === tag ? null : tag));
  }

  content(post: Post) {
    return post.content[this.languageService.language()];
  }

  date(post: Post) {
    return formatPostDate(post.date, this.languageService.language());
  }

  minutes(post: Post) {
    return readingMinutes(this.content(post));
  }
}
