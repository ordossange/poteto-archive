import Ember from 'ember';

const { Controller } = Ember;

export default Controller.extend({
  init() {
    this._super(...arguments);
    this.cart = [
      { id: 0, name: 'Socks', price: 5 },
      { id: 1, name: 'Shoes', price: 50 }
    ];
      
    this.item = {
      id: 2,
      name: 'Dog Treats',
      price: 12
    }
  }
});