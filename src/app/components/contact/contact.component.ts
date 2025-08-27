import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true, 
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  imports: [FormsModule] 
})
export class ContactComponent {
  formData: {
    fullName: string;
    email: string;
    phone: string;
    apartment: string;
    arrivalDate: string;
    departureDate: string;
    adults: number;
    children: number;
    message: string;
  } = {
    fullName: '',
    email: '',
    phone: '',
    apartment: '',
    arrivalDate: '',
    departureDate: '',
    adults: 1,
    children: 0,
    message: ''
  };

  isSubmitting = false;
  today = new Date().toISOString().split('T')[0];

  async sendEmail() {
    if (this.isSubmitting) return;
    this.isSubmitting = true;

    try {
      if (!this.validateForm()) {
        alert('Моля, попълнете всички полета коректно.');
        return;
      }

      const appScriptUrl = 'https://script.google.com/macros/s/AKfycbwXz_QBY-Qngq0kZ4oUhLTACDpGGO0HJbweTSk_DRuEqrrubJPZ-k6CBFO1XwVB0OE/exec';

      const params = new URLSearchParams({
        name: this.formData.apartment,
        start: this.formatDate(this.formData.arrivalDate),
        end: this.formatDate(this.formData.departureDate)
      });

      const availabilityRes = await fetch(`${appScriptUrl}?${params.toString()}`);
      const availability = await availabilityRes.json();

      if (!availability.available) {
        alert('Избраният апартамент или студио е зает в посочения период.');
        return;
      }

      const emailData = {
        "Съобщение": `Име: ${this.formData.fullName}\n` +
                     `Апартамент: ${this.formData.apartment}\n` +
                     `Период: ${this.formData.arrivalDate} до ${this.formData.departureDate}\n` +
                     `Гости: ${this.formData.adults} възрастни, ${this.formData.children} деца\n` +
                     `Контакти: ${this.formData.phone}, ${this.formData.email}\n` +
                     `Съобщение: ${this.formData.message || 'няма'}`
      };

      const emailResponse = await fetch('https://formspree.io/f/xdkznbvy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(emailData)
      });

      if (!emailResponse.ok) {
        const errorData = await emailResponse.json();
        throw new Error(errorData.error || 'Неуспешно изпращане на съобщението.');
      }

      alert('Съобщението е изпратено успешно!');
      this.resetForm();

    } catch (error) {
      console.error('Form submission error:', error);
      const errorMessage = this.getErrorMessage(error);
      alert(`Грешка при изпращане:\n${errorMessage}`);
    } finally {
      this.isSubmitting = false;
    }
  }

  private formatDate(dateStr: string): string {
    const d = new Date(dateStr);
    const dd = ('0' + d.getDate()).slice(-2);
    const mm = ('0' + (d.getMonth() + 1)).slice(-2);
    const yyyy = d.getFullYear();
    return `${dd}.${mm}.${yyyy}`;
  }

  private validateForm(): boolean {
    return (
      this.formData.fullName.trim() !== '' &&
      this.formData.email.trim() !== '' &&
      this.formData.phone.trim() !== '' &&
      this.formData.apartment.trim() !== '' &&
      this.formData.arrivalDate.trim() !== '' &&
      this.formData.departureDate.trim() !== '' &&
      typeof this.formData.adults === 'number' && this.formData.adults >= 1 &&
      typeof this.formData.children === 'number' && this.formData.children >= 0
    );
  }

  private resetForm() {
    this.formData = {
      fullName: '',
      email: '',
      phone: '',
      apartment: '',
      arrivalDate: '',
      departureDate: '',
      adults: 1,
      children: 0,
      message: ''
    };
  }

  private getErrorMessage(error: any): string {
    if (typeof error === 'string') return error;
    if (error instanceof Error) return error.message;
    return 'Неочаквана грешка';
  }
}
