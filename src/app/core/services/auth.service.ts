import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) { }

  signup(user: any): Observable<any> {
    return this.http.post(this.baseUrl, user);
  }

  login(email: string, password: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.baseUrl}?email=${email}&password=${password}`
    );
  }

  getUserByEmail(email: string) {
    return this.http.get<any[]>(
      `${this.baseUrl}?email=${email}`
    );
  }

  updatePassword(id: string, newPassword: string, confirmPassword: string) {
  return this.http.patch(
    `${this.baseUrl}/${id}`,
    { password: newPassword ,
     confirmPassword: newPassword } 
  );
}

}
