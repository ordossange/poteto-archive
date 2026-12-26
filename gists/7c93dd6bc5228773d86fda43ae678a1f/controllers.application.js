import Ember from 'ember';

export default Ember.Controller.extend({
  appName: 'Ember Twiddle',
  callCount: 0,
  value: null,
  
  actions: {
  	updateValue(value) {
      this.incrementProperty('callCount');
    	this.set('value', value);
    }
  }
});
