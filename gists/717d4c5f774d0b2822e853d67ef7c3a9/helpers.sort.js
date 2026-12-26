import Ember from 'ember';

const { K } = Ember;
const sortMap = {
  ascending(a, b) { return a - b; },
  descending(a, b) { return b - a; } 
};

export function sort([order, items]) {
  let sortFn = sortMap[order] || K;
  items.sort(sortFn);
  return items;
}

export default Ember.Helper.helper(sort);
