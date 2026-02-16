// import { Routes } from '@angular/router';
// import { ProductsComponent } from './pages/products-page/products-page.component';
// import { LandingComponent } from './pages/landing/landing.component';
// import { CartComponent } from './pages/cart/cart.component';
// import { AboutusComponent } from './pages/aboutus/aboutus.component';
// import { BedRoomComponent } from './pages/furniturePages/bedRoom/bed-room/bed-room.component';

// export const routes: Routes = [
//   { path: '', component: LandingComponent },   // default page
//   { path: 'products', component: ProductsComponent },
//   { path: 'cart', component: CartComponent },
//   { path: 'aboutus', component: AboutusComponent },
//   { path: 'bedroom', component: BedRoomComponent },
//   {path: 'wishlist',
//   loadComponent: () =>
//     import('./pages/wishlist/wishlist.component')
//       .then(m => m.WishlistComponent)}
// ];

import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { LandingComponent } from './pages/landing/landing.component';
import { ProductsComponent } from './pages/products-page/products-page.component';
import { CartComponent } from './pages/cart/cart.component';
import { AboutusComponent } from './pages/aboutus/aboutus.component';
import { LoginComponent } from './auth/login/login.component';
import { SignupComponent } from './auth/signup/signup.component';
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './auth/reset-password/reset-password.component';
import { DisplayProductsComponent } from './pages/display-products/display-products.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [

  // MAIN SITE (WITH HEADER + FOOTER)
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', component: LandingComponent },
      { path: 'products', component: ProductsComponent },
      { path: 'cart', component: CartComponent },
      { path: 'aboutus', component: AboutusComponent },
      { path: 'contact', component: ContactComponent },
      // { path: 'bedroom', component: BedRoomComponent },
      { path: 'products/:category',component: DisplayProductsComponent},
      {path: 'wishlist',
        loadComponent: () =>
          import('./pages/wishlist/wishlist.component')
            .then(m => m.WishlistComponent)}
    ]
  },

  // AUTH PAGES (NO HEADER + FOOTER)
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password/:id', component: ResetPasswordComponent }

];
