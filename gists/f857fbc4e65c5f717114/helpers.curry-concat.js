import Ember from 'ember';

export function curryConcat([b, a]/*, hash*/) {
	let arity = arguments[0].length;
	
  if (arity === 2) {
  	return a.concat(b);
  }
  
  if (arity === 1) {
  	return function(curried) {
    	return b.concat(curried);
    };
  }
}

export default Ember.Helper.helper(curryConcat);
