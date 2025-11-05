import { setWorldConstructor } from '@cucumber/cucumber';
import { PlaywrightWorld } from './custom-world';

setWorldConstructor(PlaywrightWorld);
