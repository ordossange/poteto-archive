import Ember from 'ember';

const { run: { later }, RSVP: { Promise } } = Ember;

export default Ember.Route.extend({
  queryParams: {
  	greeting: { refreshModel: true }
  },
  model() {
  	return new Promise((resolve, reject) => {
    	later(null, resolve, 2000);
    }); 
  }
});
