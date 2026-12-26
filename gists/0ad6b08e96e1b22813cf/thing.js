import Ember from 'ember';

const { computed, isPresent, getProperties } = Ember;

export default function isAllPresent(...dependentKeys) {
  return computed(...dependentKeys, {
    get() {
      return getProperties(this, dependentKeys).every(isPresent);
    }
  });
}

// to use:
// export default Ember.Object.extend({
//   hasValidShippingInfo: isAllPresent('shippingAddress1', 'shippingAddress2', 'shippingCity', 'shippingZip')
// });
