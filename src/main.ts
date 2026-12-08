import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { MessageService, ConfirmationService } from 'primeng/api';
import { AppComponent } from './app/app.component';
bootstrapApplication(AppComponent,{providers:[provideHttpClient(),provideAnimationsAsync(),providePrimeNG({theme:{preset:Aura,options:{darkModeSelector:false}}}),MessageService,ConfirmationService]}).catch(console.error);