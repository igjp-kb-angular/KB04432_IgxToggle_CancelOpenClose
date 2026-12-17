import { Component, ViewChild } from '@angular/core';
import { ToggleViewCancelableEventArgs } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'igx-toggle-events';

  public onOpeningHandler(args: ToggleViewCancelableEventArgs, cancelOpening: HTMLInputElement): void {
    if (cancelOpening.checked) {
      args.cancel = true;
    }
  }
  public onClosingHandler(args: ToggleViewCancelableEventArgs, cancelClosing: HTMLInputElement): void {
    if (cancelClosing.checked) {
      args.cancel = true;
    }
  }
}
