import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  IgxButtonDirective,
  IgxToggleActionDirective,
  IgxToggleDirective,
  ToggleViewCancelableEventArgs,
} from '@infragistics/igniteui-angular/directives';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxButtonDirective, IgxToggleActionDirective, IgxToggleDirective],
})
export class Home {
  // args.cancel を true にすると、展開 (縮小) がキャンセルされる。
  protected onOpeningHandler(args: ToggleViewCancelableEventArgs, cancelOpening: HTMLInputElement): void {
    if (cancelOpening.checked) {
      args.cancel = true;
    }
  }

  protected onClosingHandler(args: ToggleViewCancelableEventArgs, cancelClosing: HTMLInputElement): void {
    if (cancelClosing.checked) {
      args.cancel = true;
    }
  }
}
