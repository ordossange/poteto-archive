import Ember from 'ember';

export default Ember.Controller.extend({
    appName: 'Ember Twiddle',

	init() {
		Ember.defineProperty(this, 'foo', {
			value: 'bar',
			writable: false,
			configurable: false,
			enumerable: true
		});
	}
});
