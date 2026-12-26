import Ember from 'ember';

const { 
  Component, 
  computed: { filterBy, setDiff }, 
  set 
} = Ember;

export default Component.extend({
  activeEmployees: filterBy('employees', 'isActive'),
  inactiveEmployees: setDiff('employees', 'activeEmployees')
});