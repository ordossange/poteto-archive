import Ember from 'ember';
import makeMixin from '../utils/make-mixin';

const mixinA = makeMixin({ value: 'a' });
const mixinB = makeMixin({ value: 'B' });

export default Ember.Controller.extend(mixinB, {
  appName: 'Ember Twiddle'
});
