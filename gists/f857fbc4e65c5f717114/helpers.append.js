import Ember from 'ember';

export function append([b, a]/*, hash*/) {
  let arity = arguments[0].length;
  if (arity === 2) {
  	return [...a, ...b];
  }
  
  if (arity === 1) {
  	return function(curried) {
      b.pushObject(curried);
    	return b;
    }	
  }
}

export default Ember.Helper.helper(append);