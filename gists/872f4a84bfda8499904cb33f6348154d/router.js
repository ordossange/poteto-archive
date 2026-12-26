import Ember from 'ember';
import config from './config/environment';

const Router = Ember.Router.extend({
  location: 'none'
});

Router.map(function() {
  this.route('page', function() {
    this.route('show');
  });
});

export default Router;
