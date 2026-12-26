import Ember from 'ember';

const { get, isEmpty } = Ember;

function _reduce(key, array) {
	array = isEmpty(array) ? [] : array;
  return array.reduce((acc, item) => {
    return acc + get(item, key);
  }, 0);
}

export function reduceBy([reduceByKey, array]/*, hash*/) {
  let arity = arguments[0].length;
  
  if (arity === 2) {
    return _reduce(reduceByKey, array);
  }
  
  if (arity === 1) {
    return function(curried) {
  		return _reduce(reduceByKey, curried);
    }
  }
}

export default Ember.Helper.helper(reduceBy);
