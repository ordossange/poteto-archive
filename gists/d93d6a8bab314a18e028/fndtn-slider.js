import Ember from 'ember';

export default Ember.Component.extend({
  classNames: ['range-slider'],
  value: 0,
  attributeBindings: ['data-slider'],

  'data-slider': 0,

  valueDidChange: Em.observer('value', function(){
    this.set('data-slider', this.get('value'));
  })
});
