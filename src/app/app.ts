import { Component, signal, computed } from '@angular/core';
import { Field, form } from '@angular/forms/signals';

type Dzivnieks = {
  suga: string;
  vecums: number;
  saimnieks: string;
}

type Dzivnieki = {
  dzivniekuArrais: Dzivnieks[];
};

// UZrakstam masīvu (Array) no mūsu Dzīvniekiem
// tad uzrakstam form() izvadam uz html
// var papildināt html ar jaunu dzīvnieku

@Component({
  selector: 'app-root',
  imports: [Field],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('signals');

  signaliDzivnieki = signal<Dzivnieki>(
    {
      dzivniekuArrais: [
        { suga: 'Suns', vecums: 3, saimnieks: 'Jānis' },
        { suga: 'Kaķis', vecums: 2, saimnieks: 'Anna' },
        { suga: 'Papagailis', vecums: 1, saimnieks: 'Pēteris' }
      ]
    }
  );

  dzivniekuForma = form(this.signaliDzivnieki)

  signalsStrings = signal<string>('');
  otrsSignals = signal<string>('Initial OTRS Signal');

  setSignalu() {
    this.signalsStrings.set('Hello from signals!');
    console.log(this.signalsStrings());
  }

  updateSignalu() {
    this.signalsStrings.update((current) => current + ' Updated!');
    // [...ipriekšējāVērtība, jaunaVērtība]
    console.log(this.signalsStrings());
  }

  computedSignals = computed(() => {
    return this.signalsStrings() + ' ' + this.otrsSignals();
  });

  comp() {
    console.log(this.computedSignals());
  }
}
