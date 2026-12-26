import Ember from 'ember';

const { $, run: { scheduleOnce } } = Ember;

export default Ember.Component.extend({
  users: [
    {id: 1, fullName: 'Colin Kennedy', email: 'colin@example.com'},
    {id: 2, fullName: 'Ryan Soo', email: 'ryan@example.com'},
    {id: 3, fullName: 'Lauren Tan', email: 'lauren@example.com'},
    {id: 4, fullName: 'Jacob Jin', email: 'jacob@example.com'},
    {id: 5, fullName: 'Zach Wentz', email: 'zach@example.com'},
  ],
  
  didInsertElement() {
  	this._super(...arguments);
    scheduleOnce('afterRender', this, function() {
    	this.$('input').focus();
    });
  }
});
