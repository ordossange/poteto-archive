import Ember from 'ember';

const { set } = Ember;

export default Ember.Controller.extend({
  appName:'Ember Twiddle',
  value: 0,
  
  actions: {
    add(a, b) {
      return set(this, 'value', a + b);
    },
    
    multiply(a, b) {
      return a * b;
    }
  }
});