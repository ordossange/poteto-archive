import Ember from 'ember';

export default Ember.Route.extend({
	activate() {
    this.transitionTo('page.show');
  }/*,*/
  
//   beforeModel() {
//     this.transitionTo('page.show');
//   },
  
//   model() {
//     this.transitionTo('page.show');
//   },
  
//   afterModel() {
//     this.transitionTo('page.show');
//   }
});
