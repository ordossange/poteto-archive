import Ember from 'ember';
 
var computed = Ember.computed;
var get      = Ember.get;
 
export default Ember.Object.extend({
  fullName: computed('firstName', 'lastName', function() {
    return get(this, 'firstName') + ' ' + get(this, 'lastName');
  }),
  
  name: computed('fullName', function() {
    return get(this, 'fullName');
  })
});