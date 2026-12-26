import Ember from 'ember';

export function compose([f, g]) {
  return function(...args) {
    return f(g(...args));
  };
}

export default Ember.Helper.helper(compose);