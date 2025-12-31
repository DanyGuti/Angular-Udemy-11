import { HttpClient, HttpHeaders } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { delay, map, Observable } from 'rxjs';
import { User, UserResponse, UsersResponse } from '../interfaces/req-res';

interface State {
  users: User[];
  loading: boolean;
}

@Injectable({ providedIn: 'root' })
export class UsersService {
  #state = signal<State>({
    loading: true,
    users: [],
  });

  private http = inject(HttpClient);

  public users = computed(() => this.#state().users);
  public loading = computed(() => this.#state().loading);

  constructor() {
    this.http
      .get<UsersResponse>('https://reqres.in/api/users', {
        headers: new HttpHeaders().append(
          'x-api-key',
          'reqres_bef47f6ec58349ba8c98b71e1310a122'
        ),
      })
      .pipe(delay(1000))
      .subscribe((res) => {
        console.log(res);
        this.#state.set({
          loading: false,
          users: res.data,
        });
      });
  }

  getUserById(id: string): Observable<User> {
    return this.http
      .get<UserResponse>(`https://reqres.in/api/users/${id}`, {
        headers: new HttpHeaders().append(
          'x-api-key',
          'reqres_bef47f6ec58349ba8c98b71e1310a122'
        ),
      })
      .pipe(
        delay(1500),
        map((resp) => resp.data)
      );
  }
}
