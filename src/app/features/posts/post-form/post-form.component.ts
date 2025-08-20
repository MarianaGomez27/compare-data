import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Post } from 'src/app/core/models/post.model';
import { User } from 'src/app/core/models/user.model';
import { JsonplaceholderService } from 'src/app/core/services/jsonplaceholder.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
  users: User[] = [];
  created: Post[] = [];
  submitting = false;
  message?: string;
  error?: string;

  form = this.fb.group({
    userId: [1, [Validators.required]],
    title: ['', [Validators.required, Validators.minLength(3)]],
    body: ['', [Validators.required, Validators.minLength(10)]],
  });

  constructor(private fb: FormBuilder, private api: JsonplaceholderService) {}

  ngOnInit(): void {
    this.api.getUsers().subscribe(users => {
      this.users = users;
      if (users?.length && !this.form.value.userId) {
        this.form.patchValue({ userId: users[0].id });
      }
    });
  }

  submit(): void {
    this.message = undefined;
    this.error = undefined;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.api.createPost(this.form.value as Post).subscribe({
      next: (post) => {
        // JSONPlaceholder devuelve un objeto con id "falso" (p.ej. 101)
        this.created.unshift(post);
        this.message = '¡Post enviado! (la API de ejemplo no lo guarda, pero devuelve lo creado)';
        this.submitting = false;
        this.form.reset({ userId: this.users[0]?.id ?? 1, title: '', body: '' });
      },
      error: () => {
        this.error = 'Hubo un problema al enviar el post.';
        this.submitting = false;
      }
    });
  }
}
