import Ember from 'ember';

const { Controller } = Ember;

export default Controller.extend({
  result: 0,
  actions: {
    add(x, y, z) {
      return this.set('result', parseInt(x) + parseInt(y) + parseInt(z));
    }
  }
});