/* jshint unused: false */
import Ember from 'ember';
import canUseDOM from '../utils/can-use-dom';

function makeToString(ret) {
  return function() { return ret; };
}

export default Ember.Object.extend({
  init() {
    Ember.assert(`[ember-metrics] ${this.toString()} must implement the init hook!`);
  },

  willDestroy() {
    Ember.assert(`[ember-metrics] ${this.toString()} must implement the willDestroy hook!`);
  },

  toString() {
    const hasToStringExtension = Ember.typeOf(this.toStringExtension) === 'function';
    const extension = hasToStringExtension ? ':' + this.toStringExtension() : '';
    const ret = `ember-metrics@metrics-adapter:${extension}:${Ember.guidFor(this)}`;

    this.toString = makeToString(ret);
    return ret;
  },

  metrics: null,
  config: null,
  identify: Ember.K,
  trackEvent: Ember.K,
  trackPage: Ember.K,
  alias: Ember.K
});
